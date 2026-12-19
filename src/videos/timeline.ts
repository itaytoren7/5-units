/**
 * What the video build writes and the player reads: one timeline per video (lines, words, board
 * events, chapters, the voice track for the hosts' lips) and a list of all videos.
 */
import type { VoiceLevels } from '../podcast/captions.ts';
import type { Speaker } from './script.ts';
import type { Action } from './storyboard.ts';

export interface TimedWord {
  /** Character offset of the word in its line. */
  o: number;
  /** Start and end, seconds from the start of the video. */
  s: number;
  e: number;
}

export interface TimelineLine {
  id: string;
  speaker: Speaker;
  /** Exactly as in the script. */
  text: string;
  section: string;
  /** A linking line added for the videos (not in the script). */
  added: boolean;
  start: number;
  end: number;
  words: TimedWord[];
}

/** A board action and the moment it fires. `order` keeps the storyboard's order for actions at the same moment. */
export type TimelineEvent = Action & { t: number; line: string; order: number };

export interface Timeline {
  version: 1;
  id: string;
  subchapter: string;
  title: string;
  duration: number;
  lines: TimelineLine[];
  events: TimelineEvent[];
  chapters: { title: string; t: number }[];
  /** The sub-chapter's formula sheet, when this video shows it. */
  sheet: string[];
  voice: VoiceLevels;
}

export interface VideoEntry {
  /** `1a-2` */
  id: string;
  /** `1א` */
  subchapter: string;
  subchapterTitle: string;
  chapter: number;
  chapterTitle: string;
  /** The video's number within its sub-chapter, from 1. */
  index: number;
  title: string;
  duration: number;
  /** File names inside public/videos/. */
  audio: string;
  timeline: string;
}
