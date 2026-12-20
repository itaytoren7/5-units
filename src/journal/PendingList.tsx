import { Clock } from 'lucide-react';
import { Button, Card, Notice, SectionTitle } from '../components/ui';
import { formatShortDate } from '../lib/dates';
import { ConfirmDelete } from './ConfirmDelete';
import { deleteEntry } from './storage';
import type { JournalEntry } from './types';

/** "Waiting to be completed": entries that have a "before" and no "after". */
export function PendingList({ entries, onComplete }: { entries: JournalEntry[]; onComplete: (entry: JournalEntry) => void }) {
  if (entries.length === 0) return null;
  return (
    <Card>
      <SectionTitle icon={<Clock size={18} />} title="ממתינות להשלמה" description="מילאת את ה&quot;לפני&quot;. חסר רק ה&quot;אחרי&quot;." />
      <ul className="flex flex-col gap-2">
        {entries.map((entry) => (
          <li key={entry.id}>
            <Notice tone="orange" icon={<Clock size={18} />}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  תרגול מ-{formatShortDate(entry.before.date)} בשעה {entry.before.startTime} · ממתינה להשלמה
                  {entry.source.kind === 'set' && entry.source.setTitle && <span className="text-muted"> · {entry.source.setTitle}</span>}
                  {entry.source.kind === 'external' && entry.source.label && <span className="text-muted"> · {entry.source.label}</span>}
                </span>
                <span className="flex flex-wrap items-center gap-2">
                  <Button size="sm" variant="primary" onClick={() => onComplete(entry)}>
                    השלם
                  </Button>
                  <ConfirmDelete onConfirm={() => deleteEntry(entry.id)} />
                </span>
              </div>
            </Notice>
          </li>
        ))}
      </ul>
    </Card>
  );
}
