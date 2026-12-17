// An experiment's card in a grade's Science section: illustration, status and a door into the lab.
import { ArrowRight, CheckCircle2, Clock, FlaskConical } from 'lucide-react';
import { LabArt } from './LabArt';
import type { LabRecord } from './labProgress';
import type { Experiment } from './types';

export function LabEntry({ ex, record, onOpen }: { ex: Experiment; record?: LabRecord; onOpen: (from: { x: number; y: number }) => void }) {
  const done = Boolean(record?.completed);
  const pct = Math.round(((record?.challenges.length ?? 0) / ex.challenges.length) * 100);
  return (
    <button
      type="button"
      data-video-id={ex.id}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        onOpen({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className={`lab-entry${done ? ' is-done' : ''}`}
      style={{ '--lab-a': ex.accent[0], '--lab-b': ex.accent[1] } as React.CSSProperties}
      aria-label={`${ex.title}. ${done ? `Completed, best quiz ${record!.bestScore} of ${record!.total}.` : record?.lastOpened ? 'Started.' : 'New experiment.'} Open the experiment.`}
    >
      <span className="lab-entry-art" aria-hidden="true">
        <LabArt icon={ex.icon} small />
        <span className="lab-entry-badge">
          <FlaskConical className="h-3.5 w-3.5" /> Interactive lab
        </span>
        <span className="lab-entry-status">
          {done ? (
            <span className="lab-chip-done">
              <CheckCircle2 className="h-4 w-4" /> Done · {record!.bestScore}/{record!.total}
            </span>
          ) : record?.lastOpened ? (
            <span className="lab-ring" style={{ '--p': pct } as React.CSSProperties}>
              <span>{pct}%</span>
            </span>
          ) : null}
        </span>
      </span>
      <span className="lab-entry-body">
        <span className="lab-entry-meta">{ex.topic}</span>
        <span className="lab-entry-title">{ex.title}</span>
        <span lang="ar" dir="rtl" className="font-arabic text-sm text-[var(--text-muted)] text-start">{ex.titleAr}</span>
        <span className="lab-entry-meta flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {ex.minutes} min · {ex.challenges.length} challenges · quiz
        </span>
        <span className="lab-entry-go">
          {done ? 'Experiment again' : record?.lastOpened ? 'Continue' : 'Start experiment'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
