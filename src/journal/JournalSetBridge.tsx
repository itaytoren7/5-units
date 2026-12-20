import { Component, useEffect, useState, type ReactNode } from 'react';
import { NotebookPen } from 'lucide-react';
import type { Exercise, ExerciseSet } from '@/data/sets/types';
import { Button, Card } from '../components/ui';
import { todayIso } from '../lib/dates';
import { loadSets } from '../sets/storage';
import { useStore } from '../state/store';
import { EntryDialog, type EntryDialogMode } from './EntryDialog';
import { afterPrefillFor, sectionKeysOf, sessionScore, topicOfSet } from './setLink';
import { pendingEntries, setPrefs, updateEntry, useJournal } from './storage';
import { minutesBetween, nowLocal } from './time';
import type { JournalEntry } from './types';

/** A "starting to practice" entry links itself to a set opened within this many minutes. */
const LINK_WINDOW_MINUTES = 180;

/* For this page load: entries whose "after" form already opened by itself, and entries the student unlinked. */
const autoOpened = new Set<string>();
const unlinked = new Set<string>();

/** If anything in the journal fails, the set page goes on as if the journal did not exist. */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    /* swallowed on purpose */
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** The only journal piece the set page knows. It only reads the set and loadSets(); it never writes to the sets store. */
export function JournalSetBridge(props: { set: ExerciseSet; exercises: Exercise[]; retry: boolean; finished: boolean }) {
  // A "practise again what I got wrong" round is not a new practice.
  if (props.retry) return null;
  return (
    <Quiet>
      <Bridge set={props.set} finished={props.finished} />
    </Quiet>
  );
}

export function setResultsNow(setId: string) {
  return loadSets().progress[setId]?.results ?? {};
}

/**
 * "Complete" from the journal page or the home page: a set entry gets the same prefill as at the end of the set,
 * from the set's state at this moment. The sets data is loaded on demand, so the home page stays light.
 */
export async function completeModeFor(entry: JournalEntry): Promise<EntryDialogMode> {
  if (entry.source.kind !== 'set') return { kind: 'complete', entryId: entry.id };
  try {
    const { setById } = await import('@/data/sets');
    const set = setById(entry.source.setId);
    if (set) return { kind: 'complete', entryId: entry.id, prefill: afterPrefillFor(entry, set, setResultsNow(set.id), nowLocal()) };
  } catch {
    /* fall through: an empty form */
  }
  return { kind: 'complete', entryId: entry.id };
}

function linkTo(entry: JournalEntry, set: ExerciseSet) {
  updateEntry(entry.id, (current) => ({ ...current, source: { kind: 'set', setId: set.id, setTitle: set.title, resultsAtStart: setResultsNow(set.id) } }));
}

function Bridge({ set, finished }: { set: ExerciseSet; finished: boolean }) {
  const journal = useJournal();
  const { notify } = useStore();
  const [mode, setMode] = useState<EntryDialogMode | null>(null);
  const today = todayIso();
  const now = nowLocal();
  const pending = pendingEntries(journal);
  const linked = pending.find((entry) => entry.source.kind === 'set' && entry.source.setId === set.id);
  // An entry opened from "starting to practice" a short while ago, waiting for its set.
  const waiting = linked
    ? undefined
    : pending.find((entry) => {
        if (entry.source.kind !== 'site' || unlinked.has(entry.id)) return false;
        const age = minutesBetween(entry.before.date, entry.before.startTime, now.date, now.time);
        return age >= -5 && age <= LINK_WINDOW_MINUTES;
      });
  const progress = loadSets().progress[set.id];
  const completedAt = progress?.completedAt;
  // This run of the set is already in the journal (completed after the set was finished).
  const savedThisRun = Boolean(completedAt) && journal.entries.some((entry) => entry.source.kind === 'set' && entry.source.setId === set.id && entry.after && entry.updatedAt >= completedAt!);

  // Link the waiting entry to this set (on the exercise screen only).
  useEffect(() => {
    if (!finished && waiting) linkTo(waiting, set);
  }, [finished, waiting, set]);

  // At the end of the set, the "after" form opens by itself once per page load.
  useEffect(() => {
    if (!finished || !linked || autoOpened.has(linked.id)) return;
    autoOpened.add(linked.id);
    setMode({ kind: 'complete', entryId: linked.id, prefill: afterPrefillFor(linked, set, setResultsNow(set.id), nowLocal()) });
  }, [finished, linked, set]);

  const dialog = <EntryDialog mode={mode} onClose={() => setMode(null)} onSaved={(entry) => notify(entry.after ? 'התרגול נשמר ביומן' : 'נרשם. בהצלחה בתרגול')} />;

  if (!finished) {
    if (linked) {
      return (
        <div className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          <NotebookPen size={15} aria-hidden="true" />
          <span>התרגול הזה נרשם ביומן מ-{linked.before.startTime}</span>·
          <button
            type="button"
            className="font-semibold text-primary underline"
            onClick={() => {
              unlinked.add(linked.id);
              updateEntry(linked.id, (current) => ({ ...current, source: { kind: 'site' } }));
            }}
          >
            נתק
          </button>
          {dialog}
        </div>
      );
    }
    if (waiting) return null; // linking right now
    const unlinkedOpen = pending.find((entry) => entry.source.kind === 'site' && unlinked.has(entry.id));
    if (unlinkedOpen) {
      return (
        <div className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          <NotebookPen size={15} aria-hidden="true" />
          <span>הרשומה מ-{unlinkedOpen.before.startTime} לא מחוברת לסט הזה</span>·
          <button
            type="button"
            className="font-semibold text-primary underline"
            onClick={() => {
              unlinked.delete(unlinkedOpen.id);
              linkTo(unlinkedOpen, set);
            }}
          >
            חבר
          </button>
        </div>
      );
    }
    if (journal.prefs.offerSkippedOn === today) return dialog;
    return (
      <>
        <Card padding="sm" className="journal-offer mb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <NotebookPen size={18} aria-hidden="true" />
              </span>
              <span className="text-base">
                <b>לפני שמתחילים:</b> למלא את יומן התרגול? <span className="text-muted">פחות מדקה.</span>
              </span>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="primary" onClick={() => setMode({ kind: 'before', source: { kind: 'set', setId: set.id, setTitle: set.title, resultsAtStart: setResultsNow(set.id) } })}>
                מלא עכשיו
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setPrefs({ offerSkippedOn: today })}>
                דלג
              </Button>
            </div>
          </div>
        </Card>
        {dialog}
      </>
    );
  }

  // The finish screen.
  if (linked) {
    return (
      <>
        <Card padding="sm" className="journal-offer mb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-base">
              <NotebookPen size={18} className="text-primary" aria-hidden="true" />
              הרשומה ביומן ממתינה להשלמה.
            </span>
            <Button size="sm" variant="primary" onClick={() => setMode({ kind: 'complete', entryId: linked.id, prefill: afterPrefillFor(linked, set, setResultsNow(set.id), nowLocal()) })}>
              השלם
            </Button>
          </div>
        </Card>
        {dialog}
      </>
    );
  }
  if (savedThisRun) {
    return (
      <div className="mb-4 flex items-center gap-2 text-sm text-muted">
        <NotebookPen size={15} aria-hidden="true" />
        התרגול הזה נשמר ביומן.
      </div>
    );
  }
  if (!completedAt || completedAt.slice(0, 10) !== new Date().toISOString().slice(0, 10)) return dialog;
  // Finished without a "before": the form does not open by itself, a small card offers both parts together.
  const openBoth = () => {
    const results = setResultsNow(set.id);
    const score = sessionScore(sectionKeysOf(set), {}, results);
    const topic = topicOfSet(set);
    setMode({
      kind: 'both',
      source: { kind: 'set', setId: set.id, setTitle: set.title, resultsAtStart: {} },
      estimateStart: true,
      prefill: { draft: { questionnaire: topic.questionnaire, topicId: topic.topicId, correct: String(score.correct), total: String(score.total) }, wrongCount: score.wrong },
    });
  };
  return (
    <>
      <Card padding="sm" className="journal-offer mb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-base">
            <NotebookPen size={18} className="text-primary" aria-hidden="true" />
            להוסיף את התרגול הזה ליומן?
          </span>
          <Button size="sm" onClick={openBoth}>
            הוסף ליומן
          </Button>
        </div>
      </Card>
      {dialog}
    </>
  );
}
