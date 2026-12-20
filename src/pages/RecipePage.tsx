import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AlarmClock, Backpack, CalendarClock, Headphones, Moon, RotateCcw, Utensils } from 'lucide-react';
import { Badge, Button, Card, SectionTitle, PageHeader, Stat } from '../components/ui';
import { daysUntil, formatShortDate, parseIsoDate, weekdayName, weekdayOf } from '../lib/dates';
import { questionnaireByCode } from '../lib/questionnaires';
import { CountUp } from '../motion/components';
import { EXAM_DAYS } from '../journal/exams';
import { ConfidenceBadge, practices } from '../journal/InsightsPanel';
import { buildRecipe, clock, type DayRecipe, type Recommendation } from '../journal/recipe';
import { setExamWake, useJournal } from '../journal/storage';
import '../journal/journal.css';

function fullDate(iso: string): string {
  const date = parseIsoDate(iso);
  return `יום ${weekdayName(weekdayOf(iso))} ${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;
}

function shortDay(iso: string): string {
  const date = parseIsoDate(iso);
  return `יום ${weekdayName(weekdayOf(iso))} ${date.getDate()}.${date.getMonth() + 1}`;
}

function nickname(code: string): string {
  return questionnaireByCode(code)?.nickname ?? code;
}

/** Title, the recommendation in one sentence, the data behind it, and the confidence. */
function RecommendationView({ rec }: { rec: Recommendation }) {
  return (
    <li className="flex flex-col gap-1 rounded-2xl border border-border p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-muted">{rec.title}</span>
        {rec.state !== 'no-data' && rec.state !== 'set-wake' && <ConfidenceBadge confidence={rec.confidence} />}
      </div>
      <p className={`text-base font-bold ${rec.state === 'no-data' || rec.state === 'set-wake' ? 'text-muted' : ''}`}>{rec.text}</p>
      {rec.missing && <p className="text-sm text-muted">{rec.missing}</p>}
      {rec.evidence && (
        <p className="text-sm text-muted">
          <span className="font-semibold">הנתונים מאחורי זה: </span>
          {rec.evidence}
        </p>
      )}
    </li>
  );
}

function Countdown({ code, date, start, end }: { code: string; date: string; start: string; end: string }) {
  const days = daysUntil(date);
  return (
    <Stat
      label={`שאלון ${nickname(code)} (${questionnaireByCode(code)?.displayCode ?? code})`}
      icon={<CalendarClock size={18} />}
      value={days > 0 ? <>עוד <CountUp value={days} /> ימים</> : days === 0 ? 'היום' : 'המועד עבר'}
      hint={`${fullDate(date)} · ${start}–${end}`}
      tone={days >= 0 ? 'primary' : 'neutral'}
    />
  );
}

function DayCard({ day }: { day: DayRecipe }) {
  return (
    <Card className="flex flex-col gap-4">
      <SectionTitle icon={<AlarmClock size={18} />} title={`${shortDay(day.date)} · שאלון ${nickname(day.code)} · ${day.start}`} description={day.dayPart === 'morning' ? 'בחינת בוקר: ההמלצות נשענות קודם על תרגולי הבוקר' : 'בחינת צהריים: ההמלצות נשענות קודם על תרגולי הצהריים'} />
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold">שעת יקיצה מתוכננת</span>
        <span className="flex items-center gap-2">
          <input type="time" value={day.wake ?? ''} onChange={(event) => setExamWake(day.code, event.target.value)} aria-label={`שעת יקיצה מתוכננת ליום הבחינה של שאלון ${nickname(day.code)}`} />
          {day.wake && <Button variant="ghost" aria-label="נקה שעת יקיצה" icon={<RotateCcw size={16} />} onClick={() => setExamWake(day.code, '')} />}
        </span>
      </label>
      <ul className="flex flex-col gap-2">
        <RecommendationView rec={day.bedtime} />
      </ul>
      {day.bedtimeInfo && <p className="text-sm text-muted">על שעת ההירדמות: {day.bedtimeInfo}</p>}
      {day.note && (
        <p className="flex items-center gap-2 text-sm text-muted">
          <Moon size={15} aria-hidden="true" />
          {day.note}
        </p>
      )}
      <div className="flex flex-col gap-2">
        <h3 className="flex items-center gap-2 text-base font-bold">
          <Utensils size={16} aria-hidden="true" /> מה לאכול ומתי (הבחינה מתחילה ב-{clock(day.start)})
        </h3>
        <ul className="flex flex-col gap-2">
          {day.food.map((rec) => (
            <RecommendationView key={rec.id} rec={rec} />
          ))}
        </ul>
        {day.bestMeals && (
          <p className="text-sm text-muted">
            מה אכלת לפני שלושת תרגולי ה{day.dayPart === 'morning' ? 'בוקר' : 'צהריים'} הטובים ביותר: {day.bestMeals.join(' · ')}
          </p>
        )}
      </div>
    </Card>
  );
}

export function RecipePage() {
  const journal = useJournal();
  const recipe = useMemo(() => buildRecipe(journal.entries, journal.prefs), [journal]);

  return (
    <>
      <PageHeader
        eyebrow={
          <Link to="/journal" className="hover:underline">
            יומן תרגול
          </Link>
        }
        title="המתכון שלי ליום הבגרות"
        description="מה עבד לך בתרגולים, מתורגם לשני ימי הבחינה. כל המלצה נשענת על הנתונים שלך בלבד, ובלי נתונים אין המלצה."
      />

      <div className="flex flex-col gap-5">
        <div className="grid gap-3 sm:grid-cols-2">
          {EXAM_DAYS.map((day) => (
            <Countdown key={day.code} code={day.code} date={day.date} start={day.start} end={day.end} />
          ))}
        </div>

        <Card>
          <SectionTitle icon={<Moon size={18} />} title="לשני הימים" description="שינה, מקום ופעילות גופנית" />
          <ul className="grid gap-2 md:grid-cols-3">
            {recipe.shared.map((rec) => (
              <RecommendationView key={rec.id} rec={rec} />
            ))}
          </ul>
        </Card>

        <div className="grid gap-5 lg:grid-cols-2">
          {recipe.days.map((day) => (
            <DayCard key={day.code} day={day} />
          ))}
        </div>

        <Card>
          <SectionTitle icon={<Backpack size={18} />} title="מה לקחת למבחן" />
          <h3 className="mb-2 text-base font-bold">מהנתונים שלך</h3>
          <ul className="mb-4 grid gap-2 md:grid-cols-2">
            {recipe.kit.fromData.map((rec) => (
              <RecommendationView key={rec.id} rec={rec} />
            ))}
          </ul>
          <div className="rounded-2xl bg-surface-2 p-4">
            <h3 className="text-base font-bold">רשימה קבועה, לא מבוססת על הנתונים שלך</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {recipe.kit.fixed.map((item) => (
                <li key={item}>
                  <Badge>{item}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {recipe.headphones && (
          <Card>
            <SectionTitle icon={<Headphones size={18} />} title="אוזניות (מידע בלבד)" description="אסור להשתמש באוזניות בבחינה, ולכן אין כאן המלצה ליום הבחינה." actions={<ConfidenceBadge confidence={recipe.headphones.confidence} />} />
            <p className="text-sm text-muted">{recipe.headphones.text}</p>
          </Card>
        )}

        <p className="text-sm text-muted">
          {recipe.lastDate ? `הרשומה האחרונה: ${formatShortDate(recipe.lastDate)}. ` : 'אין עדיין רשומות ביומן. '}
          העמוד נשען על {practices(recipe.count)}.
        </p>
      </div>
    </>
  );
}
