import { useState } from 'react';
import { BookOpenCheck, ChefHat, NotebookPen } from 'lucide-react';
import { Button, Card, EmptyState, PageHeader } from '../components/ui';
import { EntryDialog, type EntryDialogMode } from '../journal/EntryDialog';
import { BackupCard } from '../journal/BackupCard';
import { EntryList } from '../journal/EntryList';
import { InsightsPanel } from '../journal/InsightsPanel';
import { completeModeFor } from '../journal/JournalSetBridge';
import { PendingList } from '../journal/PendingList';
import { pendingEntries, sortEntries, useJournal } from '../journal/storage';

export function JournalPage() {
  const journal = useJournal();
  const [mode, setMode] = useState<EntryDialogMode | null>(null);
  const pending = pendingEntries(journal);
  const all = sortEntries(journal.entries);
  const start = () => setMode({ kind: 'before', source: { kind: 'site' } });

  return (
    <>
      <PageHeader
        title="יומן תרגול"
        description="מה משפיע על הביצועים שלך. כל תרגול ממולא פעמיים: לפני ואחרי."
        actions={
          <>
            <Button variant="primary" icon={<NotebookPen size={18} />} onClick={start}>
              מתחיל תרגול
            </Button>
            <Button icon={<BookOpenCheck size={18} />} onClick={() => setMode({ kind: 'external' })}>
              תרגול חיצוני
            </Button>
            <Button variant="ghost" to="/journal/recipe" icon={<ChefHat size={18} />}>
              המתכון שלי
            </Button>
          </>
        }
      />

      {all.length === 0 ? (
        <Card>
          <EmptyState
            icon={<NotebookPen size={24} />}
            title="היומן מתחיל מעכשיו"
            description="לפני כל תרגול ממלאים כמה פרטים (שינה, אוכל, ספורט), ואחריו את התוצאה. אחרי כמה תרגולים יופיעו כאן התובנות."
            action={
              <Button variant="primary" icon={<NotebookPen size={18} />} onClick={start}>
                מתחיל תרגול
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="flex flex-col gap-5">
          <PendingList entries={pending} onComplete={(entry) => void completeModeFor(entry).then(setMode)} />
          <InsightsPanel entries={journal.entries} />
          <EntryList entries={all} onEdit={(entry) => setMode({ kind: 'edit', entryId: entry.id })} />
        </div>
      )}

      <div className="mt-5">
        <BackupCard />
      </div>

      <EntryDialog mode={mode} onClose={() => setMode(null)} />
    </>
  );
}
