import { Field, Notice } from '../components/ui';
import { questionnaireList } from '../lib/questionnaires';
import { wholeNumber, type AfterDraft, type MoreDraft } from './drafts';
import { ChipGroup, Counter, NumberField, YesNo } from './fields';
import { FOOD_CATEGORIES, foodLabels, MISTAKE_KINDS, mistakeLabels } from './labels';
import { MoreFields } from './MoreFields';

export const MIXED_TOPIC_LABEL = 'כמה נושאים / שאלון שלם';

/** The "after" part. In a set from the site the topic, score and duration arrive filled in (and stay editable). */
export function AfterForm({ value, onChange, more, onMoreChange, wrongCount, resumed }: { value: AfterDraft; onChange: (next: AfterDraft) => void; more: MoreDraft; onMoreChange: (next: MoreDraft) => void; wrongCount?: number; resumed?: boolean }) {
  const set = <K extends keyof AfterDraft>(key: K, next: AfterDraft[K]) => onChange({ ...value, [key]: next });
  const correct = wholeNumber(value.correct);
  const total = wholeNumber(value.total);
  const scoreValid = correct !== null && total !== null && total >= 1 && correct <= total;
  const percent = scoreValid ? Math.round((100 * correct) / total) : null;
  const expected = wrongCount ?? (scoreValid ? total - correct : null);
  const classified = value.mistakes.calculation + value.mistakes.focus + value.mistakes.knowledge + value.mistakes.time;
  const topicValue = value.questionnaire === 'mixed' ? 'mixed' : value.questionnaire ? `${value.questionnaire}|${value.topicId}` : '';

  return (
    <div className="flex flex-col gap-5">
      {resumed && <Notice tone="primary">הסט נמשך מתרגול קודם. נספרו רק הסעיפים שנבדקו הפעם.</Notice>}
      <Field label="נושא">
        <select
          value={topicValue}
          onChange={(event) => {
            const next = event.target.value;
            if (next === 'mixed') onChange({ ...value, questionnaire: 'mixed', topicId: '' });
            else if (next) {
              const [questionnaire, topicId] = next.split('|');
              onChange({ ...value, questionnaire: questionnaire as AfterDraft['questionnaire'], topicId });
            } else onChange({ ...value, questionnaire: '', topicId: '' });
          }}
        >
          <option value="">בחרו נושא…</option>
          {questionnaireList.map((questionnaire) => (
            <optgroup key={questionnaire.code} label={`שאלון ${questionnaire.nickname}`}>
              {questionnaire.topics.map((topic) => (
                <option key={topic.id} value={`${questionnaire.code}|${topic.id}`}>
                  {topic.title}
                </option>
              ))}
            </optgroup>
          ))}
          <option value="mixed">{MIXED_TOPIC_LABEL}</option>
        </select>
      </Field>

      <div className="flex flex-col gap-1.5">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-3">
          <NumberField label="נכונות" value={value.correct} onChange={(next) => set('correct', next)} />
          <NumberField label="מתוך" value={value.total} onChange={(next) => set('total', next)} min={1} />
          <span className="min-w-[3.5rem] pb-2.5 text-end text-lg font-bold tabular-nums" aria-live="polite">
            {percent !== null ? `${percent}%` : '—'}
          </span>
        </div>
        {correct !== null && total !== null && (total < 1 || correct > total) && <p className="text-sm font-semibold text-orange">מספר הנכונות לא יכול להיות גדול מהסך הכול.</p>}
      </div>

      <div className="journal-group">
        <span className="journal-group-label">טעויות לפי סוג</span>
        {wrongCount !== undefined && <span className="text-sm text-muted">בסט היו {wrongCount} טעויות. סווג אותן.</span>}
        <div className="journal-sub gap-1">
          {MISTAKE_KINDS.map((kind) => (
            <Counter key={kind} label={mistakeLabels[kind]} value={value.mistakes[kind]} onChange={(next) => set('mistakes', { ...value.mistakes, [kind]: next })} />
          ))}
        </div>
        {expected !== null && classified !== expected && (
          <span className="text-sm text-muted">
            סיווגת {classified} טעויות מתוך {expected}. אפשר לשמור גם כך.
          </span>
        )}
      </div>

      <YesNo label="תנאי מבחן" value={value.examConditions} onChange={(next) => set('examConditions', next)} hint="זמן מוגבל, בלי הפסקות, בלי פתרונות" />

      <YesNo label="אוכל בזמן התרגול" value={value.foodYes} onChange={(next) => set('foodYes', next)} />
      {value.foodYes && (
        <div className="journal-sub">
          <ChipGroup multiple label="מה (אפשר כמה)" options={FOOD_CATEGORIES.map((category) => ({ value: category, label: foodLabels[category] }))} value={value.foodCategories} onChange={(next) => set('foodCategories', next)} />
          <Field label="מה בדיוק? (לא חובה)">
            <input type="text" value={value.foodWhat} onChange={(event) => set('foodWhat', event.target.value)} />
          </Field>
        </div>
      )}

      <YesNo label="אוזניות בזמן התרגול" value={value.headphonesYes} onChange={(next) => set('headphonesYes', next)} />
      {value.headphonesYes && (
        <div className="journal-sub">
          <Field label="מה התנגן ברקע? (לא חובה)">
            <input type="text" value={value.headphonesWhat} onChange={(event) => set('headphonesWhat', event.target.value)} />
          </Field>
        </div>
      )}

      <NumberField label="משך בדקות" value={value.minutes} onChange={(next) => set('minutes', next)} min={1} />

      <MoreFields part="after" value={more} onChange={onMoreChange} />
    </div>
  );
}
