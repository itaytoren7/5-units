import { useId, type ReactNode } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AGO_VALUES, agoLabels } from './labels';
import type { Ago, Scale } from './types';

/** A labelled group of buttons. Not a <label>: clicking a label would press its first button. */
export function GroupField({ label, hint, children, className = '' }: { label: string; hint?: ReactNode; children: (labelId: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <div className={`journal-group ${className}`}>
      <span id={id} className="journal-group-label">
        {label}
      </span>
      {children(id)}
      {hint && <span className="text-sm text-muted">{hint}</span>}
    </div>
  );
}

const SCALE: Scale[] = [1, 2, 3, 4, 5];

export function ScalePicker({ label, value, onChange, hints }: { label: string; value: Scale | null; onChange: (next: Scale) => void; hints?: readonly [string, string] }) {
  return (
    <GroupField label={label}>
      {(labelId) => (
        <>
          <div className="journal-scale" role="radiogroup" aria-labelledby={labelId}>
            {SCALE.map((option) => (
              <button key={option} type="button" role="radio" aria-checked={value === option} onClick={() => onChange(option)}>
                {option}
              </button>
            ))}
          </div>
          {hints && (
            <div className="journal-scale-hints" aria-hidden="true">
              <span>1 · {hints[0]}</span>
              <span>5 · {hints[1]}</span>
            </div>
          )}
        </>
      )}
    </GroupField>
  );
}

export function YesNo({ label, value, onChange, hint }: { label: string; value: boolean | null; onChange: (next: boolean) => void; hint?: ReactNode }) {
  return (
    <GroupField label={label} hint={hint}>
      {(labelId) => (
        <div className="seg self-start" role="radiogroup" aria-labelledby={labelId}>
          <button type="button" role="radio" aria-checked={value === true} onClick={() => onChange(true)}>
            כן
          </button>
          <button type="button" role="radio" aria-checked={value === false} onClick={() => onChange(false)}>
            לא
          </button>
        </div>
      )}
    </GroupField>
  );
}

export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: Array<{ value: T; label: string }>; value: T | null; onChange: (next: T) => void }) {
  return (
    <GroupField label={label}>
      {(labelId) => (
        <div className="seg self-start" role="radiogroup" aria-labelledby={labelId}>
          {options.map((option) => (
            <button key={option.value} type="button" role="radio" aria-checked={value === option.value} onClick={() => onChange(option.value)}>
              {option.label}
            </button>
          ))}
        </div>
      )}
    </GroupField>
  );
}

type ChipGroupProps<T extends string> = { label: string; options: Array<{ value: T; label: string }>; hint?: ReactNode } & (
  | { multiple: true; value: T[]; onChange: (next: T[]) => void }
  | { multiple?: false; value: T | null; onChange: (next: T) => void }
);

export function ChipGroup<T extends string>(props: ChipGroupProps<T>) {
  const { label, options, hint } = props;
  return (
    <GroupField label={label} hint={hint}>
      {(labelId) =>
        props.multiple ? (
          <div className="journal-chips" role="group" aria-labelledby={labelId}>
            {options.map((option) => {
              const on = props.value.includes(option.value);
              return (
                <button key={option.value} type="button" className="journal-chip" aria-pressed={on} onClick={() => props.onChange(on ? props.value.filter((item) => item !== option.value) : [...props.value, option.value])}>
                  {option.label}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="journal-chips" role="radiogroup" aria-labelledby={labelId}>
            {options.map((option) => (
              <button key={option.value} type="button" role="radio" className="journal-chip" aria-checked={props.value === option.value} onClick={() => props.onChange(option.value)}>
                {option.label}
              </button>
            ))}
          </div>
        )
      }
    </GroupField>
  );
}

export function AgoPicker({ label, value, onChange }: { label: string; value: Ago | null; onChange: (next: Ago) => void }) {
  return <ChipGroup label={label} options={AGO_VALUES.map((ago) => ({ value: ago, label: agoLabels[ago] }))} value={value} onChange={onChange} />;
}

export function Counter({ label, value, onChange, min = 0, max = 99 }: { label: string; value: number; onChange: (next: number) => void; min?: number; max?: number }) {
  const id = useId();
  return (
    <div className="journal-counter-row">
      <span id={id} className="text-base">
        {label}
      </span>
      <div className="journal-counter" role="group" aria-labelledby={id}>
        <button type="button" aria-label={`הפחת: ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
          <Minus size={16} aria-hidden="true" />
        </button>
        <output aria-live="polite">{value}</output>
        <button type="button" aria-label={`הוסף: ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function TimeField({ label, value, onChange, hint }: { label: string; value: string; onChange: (next: string) => void; hint?: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold">{label}</span>
      <input type="time" value={value} onChange={(event) => onChange(event.target.value)} />
      {hint && <span className="text-sm text-muted">{hint}</span>}
    </label>
  );
}

/** A whole-number input kept as text while typing. */
export function NumberField({ label, value, onChange, min = 0, max, hint, placeholder }: { label: string; value: string; onChange: (next: string) => void; min?: number; max?: number; hint?: ReactNode; placeholder?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold">{label}</span>
      <input type="number" inputMode="numeric" min={min} max={max} step={1} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
      {hint && <span className="text-sm text-muted">{hint}</span>}
    </label>
  );
}
