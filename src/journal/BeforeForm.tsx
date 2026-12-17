import { useState } from 'react';
import { Moon } from 'lucide-react';
import { Field } from '../components/ui';
import { draftSleepMinutes, type BeforeDraft, type MoreDraft } from './drafts';
import { AgoPicker, ChipGroup, Choice, NumberField, ScalePicker, TimeField, YesNo } from './fields';
import { EXERCISE_KINDS, exerciseLabels, FOOD_CATEGORIES, foodLabels, SLEEP_PLACES, sleepPlaceLabels, scaleHints } from './labels';
import { MoreFields } from './MoreFields';
import { formatHoursMinutes, isPlausibleSleep } from './time';

export interface SleepCopy {
  /** HH:MM of the earlier practice the sleep was copied from. */
  fromTime: string;
}

/** The "before" part. Fields start empty on purpose (except date and time): a prefilled value gets saved without thought. */
export function BeforeForm({
  value,
  onChange,
  more,
  onMoreChange,
  copied,
  dateMin,
  dateMax,
  startHint,
}: {
  value: BeforeDraft;
  onChange: (next: BeforeDraft) => void;
  more: MoreDraft;
  onMoreChange: (next: MoreDraft) => void;
  /** Set when the sleep was copied from an earlier practice today: the sleep fields fold into one line. */
  copied: SleepCopy | null;
  dateMin?: string;
  dateMax?: string;
  startHint?: string;
}) {
  const [editSleep, setEditSleep] = useState(false);
  const set = <K extends keyof BeforeDraft>(key: K, next: BeforeDraft[K]) => onChange({ ...value, [key]: next });
  const sleep = draftSleepMinutes(value);
  const showSleepFields = !copied || editSleep;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="תאריך">
          <input type="date" value={value.date} min={dateMin} max={dateMax} onChange={(event) => set('date', event.target.value)} />
        </Field>
        <TimeField label="שעת התחלה" value={value.startTime} onChange={(next) => set('startTime', next)} hint={startHint} />
      </div>

      {showSleepFields ? (
        <>
          <div className="flex flex-col gap-1.5">
            <div className="grid gap-3 sm:grid-cols-2">
              <TimeField label="נרדמתי ב-" value={value.fellAsleep} onChange={(next) => set('fellAsleep', next)} />
              <TimeField label="התעוררתי ב-" value={value.wokeUp} onChange={(next) => set('wokeUp', next)} />
            </div>
            {sleep !== null && (
              <p className={`text-sm ${isPlausibleSleep(sleep) ? 'text-muted' : 'font-semibold text-orange'}`} aria-live="polite">
                {formatHoursMinutes(sleep)} שעות שינה{isPlausibleSleep(sleep) ? '' : '. זה נראה לא סביר, כדאי לבדוק את השעות (אפשר לשמור בכל זאת).'}
              </p>
            )}
          </div>
          <ScalePicker label="איכות שינה" value={value.sleepQuality} onChange={(next) => set('sleepQuality', next)} hints={scaleHints.sleepQuality} />
          <Choice label="איפה ישנתי" options={SLEEP_PLACES.map((place) => ({ value: place, label: sleepPlaceLabels[place] }))} value={value.sleptAt} onChange={(next) => set('sleptAt', next)} />
        </>
      ) : (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-surface-2 px-3.5 py-3 text-sm">
          <Moon size={16} className="text-muted" aria-hidden="true" />
          <span>
            <b>שינה:</b> {value.fellAsleep} עד {value.wokeUp}, איכות {value.sleepQuality}, {value.sleptAt ? sleepPlaceLabels[value.sleptAt] : ''}
          </span>
          <span className="text-muted">· הועתק מהתרגול הקודם היום ({copied!.fromTime}) ·</span>
          <button type="button" className="font-semibold text-primary underline" onClick={() => setEditSleep(true)}>
            ערוך
          </button>
        </div>
      )}

      <YesNo label="פעילות גופנית לפני" value={value.exerciseYes} onChange={(next) => set('exerciseYes', next)} />
      {value.exerciseYes && (
        <div className="journal-sub">
          <ChipGroup label="סוג" options={EXERCISE_KINDS.map((kind) => ({ value: kind, label: exerciseLabels[kind] }))} value={value.exerciseKind} onChange={(next) => set('exerciseKind', next)} />
          {value.exerciseKind === 'other' && (
            <Field label="איזו פעילות?">
              <input type="text" value={value.exerciseOther} onChange={(event) => set('exerciseOther', event.target.value)} />
            </Field>
          )}
          <NumberField label="משך בדקות" value={value.exerciseMinutes} onChange={(next) => set('exerciseMinutes', next)} min={1} />
          <AgoPicker label="כמה זמן לפני התרגול" value={value.exerciseAgo} onChange={(next) => set('exerciseAgo', next)} />
        </div>
      )}

      <YesNo label="אוכל לפני" value={value.foodYes} onChange={(next) => set('foodYes', next)} />
      {value.foodYes && (
        <div className="journal-sub">
          <ChipGroup multiple label="מה אכלת (אפשר כמה)" options={FOOD_CATEGORIES.map((category) => ({ value: category, label: foodLabels[category] }))} value={value.foodCategories} onChange={(next) => set('foodCategories', next)} />
          <AgoPicker label="כמה זמן לפני התרגול" value={value.foodAgo} onChange={(next) => set('foodAgo', next)} />
          <Field label="מה בדיוק? (לא חובה)">
            <input type="text" value={value.foodWhat} onChange={(event) => set('foodWhat', event.target.value)} />
          </Field>
        </div>
      )}

      <ScalePicker label="רמת אנרגיה" value={value.energy} onChange={(next) => set('energy', next)} hints={scaleHints.energy} />
      <ScalePicker label="רמת לחץ" value={value.stress} onChange={(next) => set('stress', next)} hints={scaleHints.stress} />

      <MoreFields part="before" value={more} onChange={onMoreChange} />
    </div>
  );
}
