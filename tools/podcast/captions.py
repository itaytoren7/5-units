"""
כתוביות מסונכרנות לפרקי הפודקאסט ("כמו lyrics").

אנחנו יודעים בדיוק מה נאמר בכל פרק (התסריט), אבל לא מתי. לכן:
1. מחלקים כל תור דיבור למשפטים. כל משפט הוא שורה בכתוביות.
2. מוצאים באודיו את רגעי השקט: ההפסקות בין משפטים ובין דוברים.
3. משבצים את גבולות המשפטים ברגעי השקט, כך שמשך כל משפט יתאים בערך לאורך שלו.
   השיבוץ נעשה בתכנון דינמי: מכל הצירופים האפשריים בוחרים את זה שהכי עקבי.

אין כאן תלות בספריות חיצוניות. מספיק Python 3.9 ומעלה.
"""

import array
import bisect
import json
import math
import re
import shutil
import struct
import subprocess
import tempfile
import warnings
from pathlib import Path

SAMPLE_RATE = 24000
FRAME = 0.01        # אורך מסגרת לניתוח עוצמה, בשניות
MIN_GAP = 0.12      # שקט קצר מזה הוא לא הפסקה (סתם עיצור)
MIN_CUE = 0.35      # משך מינימלי לשורה
LEAD = 0.12         # השורה הבאה נדלקת רגע לפני שהדיבור מתחיל
GAP_BONUS = 2.0     # כמה עדיף לשבץ גבול בהפסקה ארוכה
FREE_PENALTY = 1.5  # מחיר של גבול שלא נמצאה לו הפסקה מתאימה

try:  # מהיר, קיים עד Python 3.12
    with warnings.catch_warnings():
        warnings.simplefilter("ignore", DeprecationWarning)
        import audioop  # type: ignore
except ImportError:  # Python 3.13 ומעלה
    audioop = None


# ---------------------------------------------------------------------------
# טקסט -> שורות
# ---------------------------------------------------------------------------

def split_sentences(text):
    """מחלק תור דיבור למשפטים. משפט קצר מאוד ("כן.") מצטרף לשכן שלו."""
    parts = [p.strip() for p in re.split(r"(?<=[.!?…])\s+", text) if p.strip()]
    merged = []
    for part in parts:
        if merged and len(merged[-1]) < 12:
            merged[-1] = merged[-1] + " " + part
        else:
            merged.append(part)
    if len(merged) > 1 and len(merged[-1]) < 12:
        last = merged.pop()
        merged[-1] = merged[-1] + " " + last
    return merged


def make_cues(turns, speaker_names):
    """turns: רשימת (דובר, טקסט). מחזיר שורות עם הדובר ומספר התור."""
    cues = []
    for turn_index, (speaker, text) in enumerate(turns):
        for sentence in split_sentences(text):
            cues.append({"speaker": speaker_names.get(speaker, speaker), "text": sentence, "turn": turn_index})
    return cues


def weight(text):
    """הערכה גסה לזמן ההקראה: ספרות מוקראות כמילים שלמות, ולכן הן "כבדות" יותר."""
    digits = sum(ch.isdigit() for ch in text)
    return len(text) + 2.5 * digits + 4


# ---------------------------------------------------------------------------
# אודיו -> רגעי שקט
# ---------------------------------------------------------------------------

def frame_levels(pcm):
    """עוצמה (RMS) של כל מסגרת של 10 מילישניות."""
    step = int(SAMPLE_RATE * FRAME) * 2  # 16 ביט = 2 בתים לדגימה
    if audioop is not None:
        return [audioop.rms(pcm[i:i + step], 2) for i in range(0, len(pcm) - step + 1, step)]
    samples = array.array("h")
    samples.frombytes(pcm[: len(pcm) // 2 * 2])
    n = step // 2
    levels = []
    for i in range(0, len(samples) - n + 1, n):
        chunk = samples[i:i + n]
        levels.append(int((sum(s * s for s in chunk) / n) ** 0.5))
    return levels


def find_silences(levels):
    """מחזיר את הסף ואת רשימת קטעי השקט (התחלה, סוף) בשניות."""
    if not levels:
        return 0, []
    ordered = sorted(levels)
    floor = ordered[int(len(ordered) * 0.05)]
    loud = ordered[int(len(ordered) * 0.95)]
    threshold = floor + 0.06 * (loud - floor)
    silences, start = [], None
    for i, level in enumerate(levels + [threshold + 1]):
        quiet = level <= threshold and i < len(levels)
        if quiet and start is None:
            start = i
        elif not quiet and start is not None:
            silences.append((start * FRAME, i * FRAME))
            start = None
    return threshold, silences


# ---------------------------------------------------------------------------
# עוצמת הקול לאורך הפרק (בשביל הפה של הדמויות באתר)
# ---------------------------------------------------------------------------

VOICE_FPS = 25      # כמה ערכי עוצמה בשנייה
VOICE_RANGE = 16.0  # כמה דציבלים מתחת לשיא המקומי הפה כבר סגור
VOICE_WINDOW = 0.25 # חצי רוחב החלון של השיא המקומי, בשניות


def voice_levels(pcm):
    """
    עוצמת הדיבור, 25 פעמים בשנייה, כמחרוזת ספרות 0..9 (0 = שקט, 9 = פתוח לגמרי).
    האתר פותח לפי זה את הפה של מי שמדבר. כל ערך נמדד ביחס לשיא שסביבו (רבע שנייה לכל צד),
    כך שהפה נסגר בין הברות ולא רק בהפסקות. משפט שקט לא מנופח: השיא המקומי לא יורד
    יותר מ-10 דציבלים מתחת לעוצמה הרגילה של הפרק.
    """
    step = SAMPLE_RATE // VOICE_FPS * 2  # 16 ביט = 2 בתים לדגימה
    if audioop is not None:
        rms = [audioop.rms(pcm[i:i + step], 2) for i in range(0, len(pcm) - step + 1, step)]
    else:
        samples = array.array("h")
        samples.frombytes(pcm[: len(pcm) // 2 * 2])
        n = step // 2
        rms = [(sum(s * s for s in samples[i:i + n]) / n) ** 0.5 for i in range(0, len(samples) - n + 1, n)]
    if not rms:
        return {"fps": VOICE_FPS, "levels": ""}
    db = [20 * math.log10(max(r, 1)) for r in rms]
    typical = sorted(db)[int(len(db) * 0.97)]
    half = max(1, round(VOICE_WINDOW * VOICE_FPS))
    out = []
    for i, value in enumerate(db):
        top = max(max(db[max(0, i - half):i + half + 1]), typical - 10)
        level = min(1.0, max(0.0, (value - (top - VOICE_RANGE)) / VOICE_RANGE))
        out.append(str(round(level * 9)))
    levels = "".join(out)
    voice = {"fps": VOICE_FPS, "levels": levels}
    shapes = voice_shapes(pcm, levels)
    if shapes is not None:
        voice["shapes"] = shapes
    return voice


# ---------------------------------------------------------------------------
# צורת הפה לאורך הפרק (סנכרון שפתיים לפי הצליל, לא רק לפי העוצמה)
# ---------------------------------------------------------------------------

# תחומי תדר (הרץ) שמבדילים בין התנועות: F1 של תנועה פתוחה ("אָ") יושב סביב 700-1100,
# F2 של תנועה קדמית ("אִי", "אֶ") מעל 1700, תנועה אחורית ("אוֹ", "אוּ") מרוכזת מתחת ל-1100,
# ושורקות ("ס", "ש") חיות מעל 3800.
SHAPE_BANDS = ((80, 400), (400, 700), (700, 1100), (1100, 1700), (1700, 3200), (3800, 11000))
SHAPE_WINDOW = 1024  # דגימות לכל FFT (כ-43 מילישניות)


def _normalize(values, mask, lo_pct, hi_pct):
    """ממפה ערך גולמי ל-0..1 לפי האחוזונים שלו בתוך המסגרות הקוליות, כך שהתוצאה לא תלויה בדובר."""
    import numpy as np

    voiced = values[mask]
    if voiced.size < 10:
        return np.zeros_like(values)
    lo, hi = np.percentile(voiced, lo_pct), np.percentile(voiced, hi_pct)
    if hi - lo < 1e-6:
        return np.zeros_like(values)
    return np.clip((values - lo) / (hi - lo), 0.0, 1.0)


def voice_shapes(pcm, levels):
    """
    צורת הפה 25 פעמים בשנייה, ארבע ספרות 0..9 לכל מסגרת: פתיחת הלסת, מתיחה לצדדים ("אִי"),
    עיגול ("אוּ"), ושיניים כמעט סגורות ("ס"). מחושב מניתוח ספקטרלי (FFT) של כל מסגרת, מנורמל
    לפי הפרק עצמו ומוחלק מעט. דורש numpy; בלעדיו מחזיר None והאתר נופל חזרה לעוצמה בלבד.
    """
    try:
        import numpy as np
    except ImportError:
        return None
    frames = len(levels)
    if frames == 0:
        return ""
    x = np.frombuffer(pcm[: len(pcm) // 2 * 2], dtype="<i2").astype(np.float32) / 32768.0
    # הדגשת תדרים גבוהים (pre-emphasis): הקול נופל כ-6dB לאוקטבה, וזה משטח אותו כדי שהתחומים יהיו ברי השוואה
    x = np.concatenate(([x[0]], x[1:] - 0.95 * x[:-1])) if x.size > 1 else x
    hop = SAMPLE_RATE // VOICE_FPS
    n = SHAPE_WINDOW
    padded = np.concatenate((np.zeros(n // 2, np.float32), x, np.zeros(n, np.float32)))
    window = np.hanning(n).astype(np.float32)
    freqs = np.fft.rfftfreq(n, 1.0 / SAMPLE_RATE)
    band_masks = [(freqs >= lo) & (freqs < hi) for lo, hi in SHAPE_BANDS]
    energy = np.zeros((frames, len(SHAPE_BANDS)), np.float32)
    chunk = 2000
    for start in range(0, frames, chunk):
        count = min(chunk, frames - start)
        centers = (np.arange(start, start + count) * hop + hop // 2)
        idx = centers[:, None] + np.arange(n)[None, :]
        idx = np.minimum(idx, padded.size - 1)
        spectrum = np.abs(np.fft.rfft(padded[idx] * window, axis=1)) ** 2
        for b, mask in enumerate(band_masks):
            energy[start:start + count, b] = spectrum[:, mask].sum(axis=1)
    eps = 1e-9
    a, b, c, d, e, s = (energy[:, i] for i in range(6))
    voiced_total = a + b + c + d + e + eps
    total = voiced_total + s
    level = np.array([ord(ch) - 48 for ch in levels], np.float32) / 9.0
    speaking = level >= 0.3

    sib_ratio = s / total
    # כמה גבוה יושב F1 (לסת פתוחה: "אָ" ב-700-1100, "אִי" מתחת ל-400)
    open_raw = (0.5 * b + c + 0.8 * d) / (a + b + c + d + eps)
    # כמה אנרגיה יש גבוה (F2 של תנועה קדמית)
    wide_raw = e / (b + c + d + e + eps)
    # תנועה אחורית: F1 ב-400-700 בלי הרבה מעליו
    round_raw = b / (b + c + d + 0.1 * e + eps) * (1.0 - wide_raw)

    open_n = _normalize(open_raw, speaking, 20, 85)
    wide_n = _normalize(wide_raw, speaking, 25, 90)
    round_n = _normalize(round_raw, speaking, 40, 92)
    teeth_n = np.clip((sib_ratio - 0.22) / 0.33, 0.0, 1.0)

    gate = np.clip((level - 0.08) / 0.3, 0.0, 1.0)  # צורה בלי קול היא רעש
    voiced_gate = np.clip(level * 1.6, 0.0, 1.0)
    teeth = teeth_n * gate
    # הפה באנימציה נפתח קצת יותר מבחיים, אחרת הדיבור נראה ממולמל
    openness = np.power(level, 0.6) * (0.35 + 0.65 * open_n) * (1.0 - 0.4 * round_n) * (1.0 - 0.7 * teeth)
    wide = wide_n * voiced_gate * (1.0 - teeth)
    rounded = round_n * voiced_gate * (1.0 - teeth)

    def smooth(values, kernel=(0.25, 0.5, 0.25)):
        if values.size < 3:
            return values
        padded_values = np.concatenate(([values[0]], values, [values[-1]]))
        return np.convolve(padded_values, np.array(kernel, np.float32), mode="valid")

    def median3(values):
        if values.size < 3:
            return values
        padded_values = np.concatenate(([values[0]], values, [values[-1]]))
        return np.median(np.stack((padded_values[:-2], padded_values[1:-1], padded_values[2:])), axis=0)

    # הלסת מוחלקת פחות מהשפתיים, כדי לשמור על הקצב של ההברות; האתר מוסיף החלקה משלו בכל פריים
    columns = [smooth(openness, (0.15, 0.7, 0.15)), smooth(wide), smooth(rounded), smooth(median3(teeth))]
    digits = np.clip(np.rint(np.stack(columns, axis=1) * 9), 0, 9).astype(np.int8)
    return "".join(chr(48 + v) for v in digits.reshape(-1))


# ---------------------------------------------------------------------------
# שיבוץ
# ---------------------------------------------------------------------------

def _speech_bounds(silences, seg_start, seg_end):
    """תחילת הדיבור וסופו בתוך קטע, אחרי שמדלגים על שקט בקצוות."""
    s0, e0 = seg_start, seg_end
    for a, b in silences:
        if a <= s0 + FRAME and b > s0:
            s0 = b
        if a < e0 and b >= e0 - FRAME:
            e0 = a
    if e0 - s0 < 0.5:
        return seg_start, seg_end
    return s0, e0


def align_segment(cues, silences, seg_start, seg_end):
    """מחזיר זמן התחלה לכל שורה בקטע אודיו אחד."""
    n = len(cues)
    if n == 0:
        return []
    s0, e0 = _speech_bounds(silences, seg_start, seg_end)
    if n == 1:
        return [max(seg_start, s0 - LEAD)]

    weights = [weight(c["text"]) for c in cues]
    rate = (e0 - s0) / sum(weights)
    gaps = [(a, b) for a, b in silences if b - a >= MIN_GAP and a > s0 and b < e0]
    centers = [(a + b) / 2 for a, b in gaps]

    # מועמדים לכל גבול: ההפסקות שקרובות למיקום המשוער, ועוד "גבול חופשי" במיקום המשוער עצמו.
    candidates = []
    cum = 0.0
    for k in range(n - 1):
        cum += weights[k]
        expected = s0 + rate * cum
        window = 4 + 0.06 * (expected - s0)
        lo = bisect.bisect_left(centers, expected - window)
        hi = bisect.bisect_right(centers, expected + window)
        options = [(centers[j], -GAP_BONUS * min(gaps[j][1] - gaps[j][0], 0.8), j) for j in range(lo, hi)]
        options.append((expected, FREE_PENALTY, None))
        options.sort()
        candidates.append(options)

    def duration_cost(duration, k):
        exp = rate * weights[k]
        return (duration - exp) ** 2 / (exp + 0.5)

    # cost[k][i]: המחיר הכי נמוך כשהגבול ה-k יושב במועמד ה-i.
    inf = float("inf")
    prev_cost = [duration_cost(t - s0, 0) + extra if t - s0 >= MIN_CUE else inf for t, extra, _ in candidates[0]]
    back = [[None] * len(candidates[0])]
    for k in range(1, n - 1):
        row, row_back = [], []
        prev = candidates[k - 1]
        for t, extra, gap in candidates[k]:
            best, best_i = inf, None
            for i, (pt, _, pgap) in enumerate(prev):
                if prev_cost[i] == inf or t - pt < MIN_CUE or (gap is not None and gap == pgap):
                    continue
                c = prev_cost[i] + duration_cost(t - pt, k)
                if c < best:
                    best, best_i = c, i
            row.append(best + extra if best_i is not None else inf)
            row_back.append(best_i)
        prev_cost = row
        back.append(row_back)

    last = candidates[-1]
    final = [prev_cost[i] + duration_cost(e0 - t, n - 1) if prev_cost[i] < inf else inf for i, (t, _, _) in enumerate(last)]
    i = min(range(len(final)), key=final.__getitem__)
    if final[i] == inf:  # לא אמור לקרות; נופלים חזרה לחלוקה יחסית
        cum, starts = 0.0, [max(seg_start, s0 - LEAD)]
        for k in range(n - 1):
            cum += weights[k]
            starts.append(s0 + rate * cum)
        return starts

    chosen = []
    for k in range(n - 2, -1, -1):
        chosen.append(candidates[k][i])
        i = back[k][i] if k > 0 else None
    chosen.reverse()

    starts = [max(seg_start, s0 - LEAD)]
    for t, _, gap in chosen:
        if gap is None:
            starts.append(t)
        else:
            a, b = gaps[gap]
            starts.append(max(t, b - LEAD))
    return starts


def build_captions(cues, pcm, segments=None):
    """
    cues: השורות של כל הפרק. pcm: האודיו המלא (24kHz, מונו, 16 ביט).
    segments: אופציונלי, רשימת (התחלה, סוף, מספר שורות) לכל קטע שהוקרא בנפרד.
    כשהקטעים ידועים, כל קטע משובץ לחוד, וזה מדויק יותר.
    """
    duration = len(pcm) / 2 / SAMPLE_RATE
    _, silences = find_silences(frame_levels(pcm))
    if not segments:
        segments = [(0.0, duration, len(cues))]
    starts, index = [], 0
    for seg_start, seg_end, count in segments:
        starts += align_segment(cues[index:index + count], silences, seg_start, seg_end)
        index += count
    out = []
    for cue, start in zip(cues, starts):
        out.append({"start": round(start, 2), "speaker": cue["speaker"], "turn": cue["turn"], "text": cue["text"]})
    return {"version": 1, "duration": round(duration, 2), "cues": out, "voice": voice_levels(pcm)}


def write_captions(path, captions):
    Path(path).write_text(json.dumps(captions, ensure_ascii=False, indent=1), encoding="utf-8")


# ---------------------------------------------------------------------------
# פענוח קובץ אודיו קיים (בשביל פרקים שנוצרו לפני שהיו כתוביות)
# ---------------------------------------------------------------------------

def read_wav_pcm(path):
    """
    קורא WAV של 24kHz, מונו, 16 ביט. הקריאה ידנית (ולא עם המודול wave), כי afconvert כותב
    לפעמים כותרת מסוג "extensible" שהמודול לא מכיר בגרסאות ישנות של Python.
    """
    data = Path(path).read_bytes()
    if data[:4] != b"RIFF" or data[8:12] != b"WAVE":
        return None
    pos, fmt, pcm = 12, None, None
    while pos + 8 <= len(data):
        chunk_id = data[pos:pos + 4]
        size = struct.unpack("<I", data[pos + 4:pos + 8])[0]
        body = data[pos + 8:pos + 8 + size]
        if chunk_id == b"fmt ":
            fmt = struct.unpack("<HHIIHH", body[:16])
        elif chunk_id == b"data":
            pcm = body
        pos += 8 + size + (size & 1)
    if fmt is None or pcm is None:
        return None
    tag, channels, rate, _, _, bits = fmt
    if tag not in (1, 0xFFFE) or channels != 1 or rate != SAMPLE_RATE or bits != 16:
        return None
    return pcm


def decode_to_pcm(path):
    """מחזיר PCM של 24kHz מונו מכל קובץ אודיו, בעזרת ffmpeg או afconvert (Mac). None אם אין כלי."""
    path = Path(path)
    if path.suffix.lower() == ".wav":
        pcm = read_wav_pcm(path)
        if pcm is not None:
            return pcm
    ffmpeg = shutil.which("ffmpeg")
    if ffmpeg:
        result = subprocess.run(
            [ffmpeg, "-v", "error", "-i", str(path), "-f", "s16le", "-ac", "1", "-ar", str(SAMPLE_RATE), "-"],
            capture_output=True,
        )
        if result.returncode == 0:
            return result.stdout
    afconvert = shutil.which("afconvert")
    if afconvert:
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "decoded.wav"
            result = subprocess.run(
                [afconvert, "-f", "WAVE", "-d", f"LEI16@{SAMPLE_RATE}", "-c", "1", str(path), str(out)],
                capture_output=True,
            )
            if result.returncode == 0:
                return read_wav_pcm(out)
    return None
