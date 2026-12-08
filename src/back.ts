// One "go back a step" for the whole site, used by the floating Back button.
// Pages with their own inner levels (a worksheet lesson inside a subject, a KGS game inside KGS World)
// register a step while that level is open; the button runs the most recent one first.
import { useEffect, useSyncExternalStore } from 'react';

type Step = { run: () => void };
const steps: Step[] = [];
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

/** While `active`, pressing Back calls `onBack` instead of leaving the page. */
export function useBackStep(active: boolean, onBack: () => void) {
  useEffect(() => {
    if (!active) return;
    const step: Step = { run: onBack };
    steps.push(step);
    notify();
    return () => {
      const i = steps.lastIndexOf(step);
      if (i >= 0) steps.splice(i, 1);
      notify();
    };
  }, [active, onBack]);
}

/** Runs the innermost registered step. Returns false when there is none. */
export function runBackStep(): boolean {
  const step = steps[steps.length - 1];
  if (!step) return false;
  step.run();
  return true;
}

export function useHasBackStep(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => steps.length > 0,
  );
}
