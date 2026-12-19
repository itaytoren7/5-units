import { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { Button, Card, Notice, SectionTitle } from '../components/ui';
import { useStore } from '../state/store';
import { exportJournal, importJournal, journalFileName, loadJournal, previewImport, type MergeSummary } from './storage';

function summaryText(summary: MergeSummary): string {
  const parts = [`${summary.total} רשומות בקובץ`];
  const details = [`${summary.added} חדשות`, `${summary.updated} מעודכנות`];
  const same = summary.total - summary.added - summary.updated;
  if (same > 0) details.push(`${same} כבר קיימות`);
  return `${parts[0]}: ${details.join(', ')}.`;
}

/** The journal's own backup. Import merges by id (the later update wins) and never deletes. */
export function BackupCard() {
  const { notify } = useStore();
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<{ text: string; summary: MergeSummary } | null>(null);

  const download = () => {
    const blob = new Blob([exportJournal(loadJournal())], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = journalFileName();
    link.click();
    URL.revokeObjectURL(url);
    notify('קובץ היומן הורד');
  };

  const choose = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result);
      const summary = previewImport(text);
      if (!summary) notify('בקובץ הזה אין יומן תרגול');
      else setPending({ text, summary });
      if (input.current) input.current.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <Card>
      <SectionTitle icon={<Download size={18} />} title="גיבוי היומן" description="היומן נכלל גם בגיבוי הכללי שבהגדרות. כאן אפשר לגבות ולשחזר רק אותו. ייבוא ממזג רשומות ולא מוחק אף רשומה." />
      <div className="flex flex-wrap gap-2">
        <Button icon={<Download size={16} />} onClick={download}>
          ייצוא היומן (JSON)
        </Button>
        <Button icon={<Upload size={16} />} onClick={() => input.current?.click()}>
          ייבוא יומן מקובץ
        </Button>
        <input ref={input} type="file" accept="application/json,.json" hidden onChange={(event) => choose(event.target.files?.[0])} />
      </div>
      {pending && (
        <div className="mt-4">
          <Notice tone="primary" icon={<Upload size={18} />}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>{summaryText(pending.summary)}</span>
              <span className="flex gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => {
                    const result = importJournal(pending.text);
                    setPending(null);
                    notify(result ? `היומן יובא: ${result.added} חדשות, ${result.updated} מעודכנות` : 'בקובץ הזה אין יומן תרגול');
                  }}
                >
                  ייבא
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setPending(null)}>
                  ביטול
                </Button>
              </span>
            </div>
          </Notice>
        </div>
      )}
    </Card>
  );
}
