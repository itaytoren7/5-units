import { useState } from 'react';
import { CircleCheck, ListChecks, NotebookPen } from 'lucide-react';
import { Button } from '../components/ui';
import { useStore } from '../state/store';
import { EntryDialog, type EntryDialogMode } from './EntryDialog';
import { completeModeFor } from './JournalSetBridge';
import { pendingEntries, useJournal } from './storage';

/** "Starting to practice" on the home page: opens the "before" part. The entry links itself to the next set that is opened. */
export function StartPracticeButton() {
  const journal = useJournal();
  const { notify } = useStore();
  const [mode, setMode] = useState<EntryDialogMode | null>(null);
  const pending = pendingEntries(journal)[0];

  return (
    <>
      <Button variant="primary" size="lg" icon={<NotebookPen size={18} />} onClick={() => setMode({ kind: 'before', source: { kind: 'site' } })}>
        מתחיל תרגול
      </Button>
      {pending && (
        // Last in the row and on a line of its own, under the buttons.
        <p className="order-last basis-full text-sm text-muted">
          יש רשומה ממתינה מ-{pending.before.startTime} ·{' '}
          <button type="button" className="font-semibold text-primary underline" onClick={() => void completeModeFor(pending).then(setMode)}>
            השלם
          </button>
        </p>
      )}
      <EntryDialog
        mode={mode}
        onClose={() => setMode(null)}
        onSaved={(entry) => notify(entry.after ? 'התרגול נשמר ביומן' : 'נרשם. בהצלחה בתרגול')}
        doneView={
          mode?.kind === 'before'
            ? (_entry, close) => (
                <div className="flex flex-col items-center gap-3 py-6 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-green-soft text-green">
                    <CircleCheck size={26} aria-hidden="true" />
                  </span>
                  <p className="text-lg font-bold">נרשם. בהצלחה בתרגול</p>
                  <p className="max-w-sm text-sm text-muted">הרשומה תתחבר לסט הבא שתפתח באתר. אחרי הסט ייפתח טופס ה"אחרי".</p>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    <Button variant="primary" to="/sets" icon={<ListChecks size={18} />}>
                      לסטים לתרגול
                    </Button>
                    <Button onClick={close}>סגור</Button>
                  </div>
                </div>
              )
            : undefined
        }
      />
    </>
  );
}
