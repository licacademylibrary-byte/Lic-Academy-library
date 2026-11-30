// The Science Lab: one interactive experiment = metadata + teaching text + a live simulation component.
import type { ComponentType } from 'react';

export interface LabQuestion {
  q: string;
  options: string[];
  answer: number; // index of the correct option
  why: string; // shown after the quiz is submitted
}

export interface Challenge {
  id: string;
  text: string;
}

/** What a simulation can tell the lab around it. */
export interface SimProps {
  /** A challenge was achieved (ids from the experiment's `challenges`). */
  onGoal: (id: string) => void;
  /** A short observation for the lab notebook ("The coin sank."). */
  onLog: (text: string) => void;
  /** Challenges already achieved in this run (a sim may use it for hints). */
  goals: ReadonlySet<string>;
}

export type LabIcon = 'drop' | 'sprout' | 'flame' | 'zap' | 'orbit' | 'leaf' | 'scale' | 'flask' | 'rocket';

export interface Experiment {
  id: string;
  grade: number; // 1..9
  title: string;
  titleAr: string;
  topic: string; // curriculum strand, e.g. "Matter and materials"
  minutes: number;
  icon: LabIcon;
  accent: [string, string]; // gradient colours for the card and intro
  intro: string;
  objective: string;
  prediction: { q: string; options: string[]; answer: number; reveal: string };
  challenges: Challenge[];
  explanation: string[];
  conclusion: string[];
  quiz: LabQuestion[];
  Sim: ComponentType<SimProps>;
}
