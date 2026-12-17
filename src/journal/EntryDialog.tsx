import { useState, type ReactNode } from 'react';
import { Save } from 'lucide-react';
import { Button, Field } from '../components/ui';
import { addDays, formatShortDate, todayIso } from '../lib/dates';
import { uid } from '../lib/ids';
import { useStore } from '../state/store';
import { AfterForm } from './AfterForm';
import { BeforeForm, type SleepCopy } from './BeforeForm';
import {
  afterDraftOf,
  afterOf,
  beforeDraftOf,
  beforeOf,
  clearSleep,
  copySleep,
  emptyAfter,
  emptyBefore,
  missingAfter,
  missingBefore,
  moreDraftOf,
  moreOf,
  sleepSourceFor,
  wholeNumber,
  type AfterDraft,
  type BeforeDraft,
  type MoreDraft,
} from './drafts';
import { JournalDialog } from './JournalDialog';
import { addEntry, journalSnapshot, updateEntry } from './storage';
import { nowLocal } from './time';
import type { EntrySource, JournalEntry } from './types';

/** What a set from the site fills in on the "after" part. */
export interface AfterPrefill {
  draft: Partial<AfterDraft>;
  /** Wrong answers in this practice, for the line "there were 4 mistakes, classify them". */
  wrongCount?: number;
  resumed?: boolean;
}

export type EntryDialogMode =
  /** New entry, the "before" part only (the entry waits for its "after"). */
  | { kind: 'before'; source: EntrySource }
  /** New external practice: both parts, can save the "before" alone. */
  | { kind: 'external' }
  /** New entry for a practice that already happened (a set finished without a "before"): both parts together. */
  | { kind: 'both'; source: EntrySource; prefill?: AfterPrefill; estimateStart?: boolean }
  /** Complete a pending entry. */
  | { kind: 'complete'; entryId: string; prefill?: AfterPrefill }
  /** Edit an existing entry, both parts. */
  | { kind: 'edit'; entryId: string };

export function EntryDialog({ mode, onClose, onSaved, doneView }: { mode: EntryDialogMode | null; onClose: () => void; onSaved?: (entry: JournalEntry) => void; doneView?: (entry: JournalEntry, close: () => void) => ReactNode }) {
  if (!mode) return null;
  const key = 'entryId' in mode ? `${mode.kind}:${mode.entryId}` : mode.kind;
  return <EntryEditor key={key} mode={mode} onClose={onClose} onSaved={onSaved} doneView={doneView} />;
}

function minutesAgo(minutes: number, now = new Date()): { date: string; time: string } {
  return nowLocal(new Date(now.getTime() - minutes * 60_000));
}

function EntryEditor({ mode, onClose, onSaved, doneView }: { mode: EntryDialogMode; onClose: () => void; onSaved?: (entry: JournalEntry) => void; doneView?: (entry: JournalEntry, close: () => void) => ReactNode }) {
  const { notify } = useStore();
  const [initial] = useState(() => {
    const entries = journalSnapshot().entries;
    const existing = 'entryId' in mode ? entries.find((entry) => entry.id === mode.entryId) : undefined;
    const now = nowLocal();
    let before: BeforeDraft = existing ? beforeDraftOf(existing.before) : emptyBefore(now.date, now.time);
    let more: MoreDraft = moreDraftOf(existing?.more);
    let copied: SleepCopy | null = null;
    if (!existing) {
      const source = sleepSourceFor(entries, now.date);
      if (source) {
        ({ before, more } = copySleep(before, more, source));
        copied = { fromTime: source.before.startTime };
      }
    }
    const prefill = mode.kind === 'both' || mode.kind === 'complete' ? mode.prefill : undefined;
    const after: AfterDraft = existing?.after ? afterDraftOf(existing.after) : { ...emptyAfter(), ...prefill?.draft };
    const label = existing?.source.kind === 'external' ? (existing.source.label ?? '') : '';
    return { existing, before, more, after, copied, label, prefill };
  });
  const { existing, prefill } = initial;
  const [before, setBeforeState] = useState(initial.before);
  const [after, setAfterState] = useState(initial.after);
  const [more, setMore] = useState(initial.more);
  const [copied, setCopied] = useState(initial.copied);
  const [label, setLabel] = useState(initial.label);
  const [startTouched, setStartTouched] = useState(false);
  const [saved, setSaved] = useState<JournalEntry | null>(null);

  const isNew = !existing;
  const estimateStart = mode.kind === 'both' && mode.estimateStart;

  const setBefore = (next: BeforeDraft) => {
    if (next.startTime !== before.startTime || next.date !== before.date) setStartTouched(true);
    if (copied && next.date !== before.date) {
      // A different date: the sleep copied from today's practice no longer applies.
      const cleared = clearSleep(next, more);
      setBeforeState(cleared.before);
      setMore(cleared.more);
      setCopied(null);
      return;
    }
    setBeforeState(next);
  };

  const setAfter = (next: AfterDraft) => {
    setAfterState(next);
    // The start time of a practice that already happened is an estimate: now minus its duration.
    if (estimateStart && !startTouched && next.minutes !== after.minutes) {
      const minutes = wholeNumber(next.minutes);
      if (minutes !== null && minutes > 0 && minutes <= 24 * 60) {
        const start = minutesAgo(minutes);
        if (copied && start.date !== before.date) {
          const cleared = clearSleep({ ...before, ...start }, more);
          setBeforeState(cleared.before);
          setMore(cleared.more);
          setCopied(null);
        } else setBeforeState({ ...before, date: start.date, startTime: start.time });
      }
    }
  };

  if ('entryId' in mode && !existing) {
    // The entry was deleted meanwhile.
    return null;
  }

  const missingB = missingBefore(before);
  const missingA = missingAfter(after);
  const showBefore = mode.kind !== 'complete';
  const showAfter = mode.kind !== 'before';
  const canSaveBeforeOnly = mode.kind === 'external' || (mode.kind === 'edit' && !existing?.after);

  const finish = (entry: JournalEntry, message: string) => {
    onSaved?.(entry);
    if (doneView) setSaved(entry);
    else {
      notify(message);
      onClose();
    }
  };

  const sourceOf = (): EntrySource => {
    if (mode.kind === 'before' || mode.kind === 'both') return mode.source;
    const text = label.trim();
    return text ? { kind: 'external', label: text } : { kind: 'external' };
  };

  const save = (withAfter: boolean) => {
    if (showBefore && missingB.length) return;
    if (withAfter && missingA.length) return;
    const nextMore = moreOf(more);
    const stamp = new Date().toISOString();
    if (isNew) {
      const entry: JournalEntry = { id: uid('j'), createdAt: stamp, updatedAt: stamp, source: sourceOf(), before: beforeOf(before) };
      if (withAfter) entry.after = afterOf(after);
      if (nextMore) entry.more = nextMore;
      addEntry(entry);
      finish(entry, withAfter ? 'התרגול נשמר ביומן' : 'נשמר. הרשומה ממתינה להשלמה');
      return;
    }
    let result = null as JournalEntry | null;
    updateEntry(existing.id, (entry) => {
      const next: JournalEntry = { ...entry };
      if (showBefore) next.before = beforeOf(before);
      if (withAfter) next.after = afterOf(after);
      if (existing.source.kind === 'external') next.source = sourceOf();
      if (nextMore) next.more = nextMore;
      else delete next.more;
      result = next;
      return next;
    });
    if (result) finish(result, withAfter ? 'התרגול נשמר ביומן' : 'השינויים נשמרו');
  };

  const missing = [...(showBefore ? missingB : []), ...(showAfter ? missingA : [])];
  const primaryDisabled = missing.length > 0;

  const title =
    mode.kind === 'before' ? 'לפני התרגול' : mode.kind === 'external' ? 'תרגול חיצוני' : mode.kind === 'both' ? 'להוסיף את התרגול הזה ליומן' : mode.kind === 'complete' ? 'אחרי התרגול' : 'עריכת רשומה';
  const description =
    mode.kind === 'before'
      ? 'פחות מדקה. השדות ריקים בכוונה, כדי שכל ערך ייבחר במחשבה.'
      : mode.kind === 'complete' && existing
        ? `תרגול מ-${formatShortDate(existing.before.date)} בשעה ${existing.before.startTime}`
        : mode.kind === 'external'
          ? 'ספר, שאלון מודפס או כל תרגול שלא באתר. אפשר לשמור עכשיו רק את ה"לפני" ולהשלים אחר כך.'
          : undefined;

  if (saved && doneView) {
    return (
      <JournalDialog open onClose={onClose} title={title}>
        {doneView(saved, onClose)}
      </JournalDialog>
    );
  }

  const today = todayIso();
  const footer = (
    <>
      <div className="flex flex-wrap gap-2">
        {canSaveBeforeOnly && (
          <Button variant={missingA.length ? 'primary' : 'secondary'} icon={<Save size={16} />} disabled={missingB.length > 0} onClick={() => save(false)}>
            שמור רק את ה"לפני"
          </Button>
        )}
        <Button type="submit" variant={canSaveBeforeOnly && missingA.length ? 'secondary' : 'primary'} icon={<Save size={16} />} disabled={primaryDisabled}>
          {mode.kind === 'before' ? 'שמור והתחל' : canSaveBeforeOnly ? 'שמור הכול' : 'שמור'}
        </Button>
        <Button variant="ghost" onClick={onClose}>
          ביטול
        </Button>
      </div>
      {missing.length > 0 && <span className="text-sm text-muted">חסר: {missing.join(', ')}</span>}
    </>
  );

  return (
    <JournalDialog open onClose={onClose} title={title} description={description} footer={footer} onSubmit={() => (primaryDisabled ? undefined : save(showAfter))}>
      <div className="flex flex-col gap-6">
        {(mode.kind === 'external' || existing?.source.kind === 'external') && (
          <Field label="מה תרגלת? (לא חובה)">
            <input type="text" value={label} onChange={(event) => setLabel(event.target.value)} placeholder="למשל: ספר, עמוד 112" />
          </Field>
        )}
        {showBefore && (
          <section className="flex flex-col gap-3">
            {showAfter && <h3 className="journal-section-title">לפני התרגול</h3>}
            <BeforeForm
              value={before}
              onChange={setBefore}
              more={more}
              onMoreChange={setMore}
              copied={copied}
              dateMin={isNew ? addDays(today, -1) : undefined}
              dateMax={isNew ? today : undefined}
              startHint={estimateStart && !startTouched ? 'הערכה: עכשיו פחות משך התרגול' : undefined}
            />
          </section>
        )}
        {showAfter && (
          <section className="flex flex-col gap-3">
            {showBefore && <h3 className="journal-section-title border-t border-border pt-5">אחרי התרגול</h3>}
            <AfterForm value={after} onChange={setAfter} more={more} onMoreChange={setMore} wrongCount={prefill?.wrongCount} resumed={prefill?.resumed} />
          </section>
        )}
      </div>
    </JournalDialog>
  );
}
