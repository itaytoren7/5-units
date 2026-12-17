import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Collapse, Field } from '../components/ui';
import type { MoreDraft } from './drafts';
import { ChipGroup, Counter, ScalePicker } from './fields';
import { PHONE_PLACES, phoneLabels, scaleHints } from './labels';

/** "More details": folded, all optional, never blocks saving. */
export function MoreFields({ part, value, onChange }: { part: 'before' | 'after'; value: MoreDraft; onChange: (next: MoreDraft) => void }) {
  const filled = part === 'before' ? value.nightWakeups !== null || value.mood !== null : value.waterCups !== null || value.breaks !== null || value.phone !== null || value.notes.trim() !== '';
  const [open, setOpen] = useState(filled);
  return (
    <div className="flex flex-col gap-2">
      <button type="button" className="btn btn-ghost btn-sm self-start" aria-expanded={open} onClick={() => setOpen(!open)}>
        <ChevronDown size={16} className={open ? 'rotate-180' : ''} aria-hidden="true" />
        עוד פרטים (לא חובה)
      </button>
      <Collapse open={open}>
        <div className="journal-sub">
          {part === 'before' ? (
            <>
              <Counter label="התעוררויות בלילה" value={value.nightWakeups ?? 0} onChange={(next) => onChange({ ...value, nightWakeups: next })} />
              <ScalePicker label="מצב רוח" value={value.mood} onChange={(mood) => onChange({ ...value, mood })} hints={scaleHints.mood} />
            </>
          ) : (
            <>
              <Counter label="שתיית מים (כוסות)" value={value.waterCups ?? 0} onChange={(next) => onChange({ ...value, waterCups: next })} />
              <Counter label="מספר הפסקות" value={value.breaks ?? 0} onChange={(next) => onChange({ ...value, breaks: next })} />
              <ChipGroup label="איפה היה הטלפון" options={PHONE_PLACES.map((place) => ({ value: place, label: phoneLabels[place] }))} value={value.phone} onChange={(phone) => onChange({ ...value, phone })} />
              <Field label="הערות">
                <textarea rows={2} value={value.notes} onChange={(event) => onChange({ ...value, notes: event.target.value })} />
              </Field>
            </>
          )}
        </div>
      </Collapse>
    </div>
  );
}
