import { useState } from 'react';
import { ChevronDown, ListChecks, Pencil } from 'lucide-react';
import { Badge, Button, Card, Collapse, SectionTitle, type Tone } from '../components/ui';
import { formatShortDate } from '../lib/dates';
import { questionnaireByCode } from '../lib/questionnaires';
import { MIXED_TOPIC_LABEL } from './AfterForm';
import { ConfirmDelete } from './ConfirmDelete';
import { agoLabels, dayPartLabels, exerciseLabels, foodLabels, mistakeLabels, MISTAKE_KINDS, phoneLabels, sleepPlaceLabels } from './labels';
import { deleteEntry } from './storage';
import { dayPart, formatHoursMinutes, sleepMinutes } from './time';
import type { AfterPart, JournalEntry } from './types';

export function topicLabel(after: AfterPart | undefined): string {
  if (!after) return '';
  if (after.topic.questionnaire === 'mixed') return MIXED_TOPIC_LABEL;
  const questionnaire = questionnaireByCode(after.topic.questionnaire);
  const topic = questionnaire?.topics.find((item) => item.id === after.topic.topicId);
  return `${topic?.title ?? after.topic.topicId}${questionnaire ? ` · ${questionnaire.nickname}` : ''}`;
}

/** The same colours as the set's finish screen: green from 85, orange from 55, red below. */
export function percentTone(percent: number): Tone {
  return percent >= 85 ? 'green' : percent >= 55 ? 'orange' : 'red';
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Details({ entry }: { entry: JournalEntry }) {
  const { before, after, more, source } = entry;
  return (
    <dl className="journal-details">
      <Row label="מקור">{source.kind === 'set' ? `סט באתר: ${source.setTitle}` : source.kind === 'external' ? `חיצוני${source.label ? `: ${source.label}` : ''}` : 'מהאתר ("מתחיל תרגול")'}</Row>
      <Row label="מתי">
        {formatShortDate(before.date)} בשעה {before.startTime} ({dayPartLabels[dayPart(before.startTime)]})
      </Row>
      <Row label="שינה">
        {before.fellAsleep} עד {before.wokeUp} · {formatHoursMinutes(sleepMinutes(before.fellAsleep, before.wokeUp))} שעות · איכות {before.sleepQuality} · {sleepPlaceLabels[before.sleptAt]}
        {more?.nightWakeups !== undefined && ` · ${more.nightWakeups} התעוררויות`}
      </Row>
      <Row label="פעילות גופנית לפני">{before.exercise ? `${before.exercise.kind === 'other' && before.exercise.otherText ? before.exercise.otherText : exerciseLabels[before.exercise.kind]}, ${before.exercise.minutes} דק׳, ${agoLabels[before.exercise.ago]} לפני` : 'לא'}</Row>
      <Row label="אוכל לפני">{before.food ? `${before.food.categories.map((category) => foodLabels[category]).join(' + ')}, ${agoLabels[before.food.ago]} לפני${before.food.what ? ` (${before.food.what})` : ''}` : 'לא'}</Row>
      <Row label="אנרגיה · לחץ">
        {before.energy} · {before.stress}
        {more?.mood !== undefined && ` · מצב רוח ${more.mood}`}
      </Row>
      {after ? (
        <>
          <Row label="נושא">{topicLabel(after)}</Row>
          <Row label="תוצאה">
            {after.correct} מתוך {after.total} ({Math.round((100 * after.correct) / after.total)}%) · {after.minutes} דק׳
          </Row>
          <Row label="טעויות">{MISTAKE_KINDS.map((kind) => `${mistakeLabels[kind]}: ${after.mistakes[kind]}`).join(' · ')}</Row>
          <Row label="תנאי מבחן">{after.examConditions ? 'כן' : 'לא'}</Row>
          <Row label="אוכל בזמן התרגול">{after.foodDuring ? `${after.foodDuring.categories.map((category) => foodLabels[category]).join(' + ')}${after.foodDuring.what ? ` (${after.foodDuring.what})` : ''}` : 'לא'}</Row>
          <Row label="אוזניות">{after.headphones ? (after.headphones.used ? `כן${after.headphones.what ? `: ${after.headphones.what}` : ''}` : 'לא') : 'לא מולא'}</Row>
        </>
      ) : (
        <Row label="אחרי">ממתינה להשלמה</Row>
      )}
      {(more?.waterCups !== undefined || more?.breaks !== undefined || more?.phone) && (
        <Row label="עוד">
          {[more?.waterCups !== undefined ? `${more.waterCups} כוסות מים` : '', more?.breaks !== undefined ? `${more.breaks} הפסקות` : '', more?.phone ? `טלפון ${phoneLabels[more.phone]}` : ''].filter(Boolean).join(' · ')}
        </Row>
      )}
      {more?.notes && <Row label="הערות">{more.notes}</Row>}
    </dl>
  );
}

function EntryRow({ entry, onEdit }: { entry: JournalEntry; onEdit: (entry: JournalEntry) => void }) {
  const [open, setOpen] = useState(false);
  const { before, after } = entry;
  const percent = after ? Math.round((100 * after.correct) / after.total) : null;
  return (
    <li className="rounded-2xl border border-border">
      <button type="button" className="journal-row" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="min-w-[7.5rem] font-semibold tabular-nums">
          {formatShortDate(before.date)} · {before.startTime}
        </span>
        <span className="min-w-0 flex-1 truncate">{after ? topicLabel(after) : entry.source.kind === 'set' ? entry.source.setTitle : entry.source.kind === 'external' ? (entry.source.label ?? 'תרגול חיצוני') : 'תרגול'}</span>
        <span className="flex flex-wrap items-center gap-1.5">
          {percent !== null ? <Badge tone={percentTone(percent)}>{percent}%</Badge> : <Badge tone="orange">ממתינה</Badge>}
          <Badge>{formatHoursMinutes(sleepMinutes(before.fellAsleep, before.wokeUp))} ש׳ שינה</Badge>
          {entry.source.kind === 'external' && <Badge tone="blue">חיצוני</Badge>}
          {after?.examConditions && <Badge tone="primary">תנאי מבחן</Badge>}
        </span>
        <ChevronDown size={18} className={`shrink-0 text-muted ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <Collapse open={open}>
        <Details entry={entry} />
        <div className="flex flex-wrap gap-2 px-4 pb-4">
          <Button size="sm" icon={<Pencil size={15} />} onClick={() => onEdit(entry)}>
            עריכה
          </Button>
          <ConfirmDelete onConfirm={() => deleteEntry(entry.id)} />
        </div>
      </Collapse>
    </li>
  );
}

/** Every entry, newest first. */
export function EntryList({ entries, onEdit }: { entries: JournalEntry[]; onEdit: (entry: JournalEntry) => void }) {
  if (entries.length === 0) return null;
  return (
    <Card>
      <SectionTitle icon={<ListChecks size={18} />} title="כל הרשומות" description={`${entries.length} רשומות, מהחדשה לישנה`} />
      <ul className="flex flex-col gap-2">
        {entries.map((entry) => (
          <EntryRow key={entry.id} entry={entry} onEdit={onEdit} />
        ))}
      </ul>
    </Card>
  );
}
