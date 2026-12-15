// An on-screen math keyboard for typed answers: numbers, operations, fractions, powers, roots and symbols.
// It types at the cursor, so students can fix any part of an answer. On phones it stands in for the
// phone's own keyboard (which hides the question); "ABC" switches back to letters when an answer needs words.
import { Delete, Keyboard } from 'lucide-react';
import { useEffect, useRef, type RefObject } from 'react';

type Key = { label: string; insert?: string; act?: 'back' | 'clear' | 'left' | 'right'; aria?: string; wide?: boolean; kind?: 'num' | 'op' | 'fn' | 'ctl' };

// 6 columns. Digits in the middle like a calculator; operations on the right; extra math on the left.
const KEYS: Key[] = [
  { label: '(', kind: 'fn' }, { label: ')', kind: 'fn' }, { label: '7', kind: 'num' }, { label: '8', kind: 'num' }, { label: '9', kind: 'num' }, { label: '÷', aria: 'divided by', kind: 'op' },
  { label: 'x²', insert: '²', aria: 'squared', kind: 'fn' }, { label: 'x³', insert: '³', aria: 'cubed', kind: 'fn' }, { label: '4', kind: 'num' }, { label: '5', kind: 'num' }, { label: '6', kind: 'num' }, { label: '×', aria: 'times', kind: 'op' },
  { label: '√', aria: 'square root', kind: 'fn' }, { label: 'π', aria: 'pi', kind: 'fn' }, { label: '1', kind: 'num' }, { label: '2', kind: 'num' }, { label: '3', kind: 'num' }, { label: '−', aria: 'minus', kind: 'op' },
  { label: 'a/b', insert: '/', aria: 'fraction bar', kind: 'fn' }, { label: '%', aria: 'percent', kind: 'fn' }, { label: '0', kind: 'num' }, { label: '.', aria: 'decimal point', kind: 'num' }, { label: ',', aria: 'comma', kind: 'num' }, { label: '+', aria: 'plus', kind: 'op' },
  { label: 'x', aria: 'x', kind: 'fn' }, { label: 'y', aria: 'y', kind: 'fn' }, { label: '°', aria: 'degrees', kind: 'fn' }, { label: '<', aria: 'less than', kind: 'op' }, { label: '>', aria: 'greater than', kind: 'op' }, { label: '=', aria: 'equals', kind: 'op' },
  { label: '≤', aria: 'less than or equal to', kind: 'op' }, { label: '≥', aria: 'greater than or equal to', kind: 'op' }, { label: '←', act: 'left', aria: 'move left', kind: 'ctl' }, { label: '→', act: 'right', aria: 'move right', kind: 'ctl' }, { label: '⌫', act: 'back', aria: 'delete', kind: 'ctl' }, { label: 'Clear', act: 'clear', aria: 'clear the answer', kind: 'ctl' },
];

interface Props {
  inputRef: RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (v: string) => void;
  /** Hide the keys and use the phone's own keyboard (for answers with words). */
  onUseLetters: () => void;
}

export function MathKeys({ inputRef, value, onChange, onUseLetters }: Props) {
  const caret = useRef<number | null>(null);

  // After the answer changes, put the cursor where the key left it.
  useEffect(() => {
    const el = inputRef.current;
    if (el && caret.current !== null) {
      const at = caret.current;
      caret.current = null;
      try { el.setSelectionRange(at, at); } catch { /* not focusable right now */ }
    }
  }, [value, inputRef]);

  function press(k: Key) {
    const el = inputRef.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    let next = value;
    let at = start;
    if (k.act === 'left') at = Math.max(0, start - 1);
    else if (k.act === 'right') at = Math.min(value.length, end + 1);
    else if (k.act === 'clear') { next = ''; at = 0; }
    else if (k.act === 'back') {
      if (start !== end) { next = value.slice(0, start) + value.slice(end); at = start; }
      else if (start > 0) { next = value.slice(0, start - 1) + value.slice(start); at = start - 1; }
    } else {
      const text = k.insert ?? k.label;
      next = value.slice(0, start) + text + value.slice(end);
      at = start + text.length;
    }
    caret.current = at;
    if (next !== value) onChange(next);
    else if (el) { try { el.setSelectionRange(at, at); } catch { /* ignore */ } }
  }

  return (
    <div className="ws-mathkeys" role="group" aria-label="Math keyboard">
      <div className="ws-mathkeys-grid">
        {KEYS.map((k) => (
          <button
            key={k.label}
            type="button"
            className={`ws-mk ws-mk-${k.kind ?? 'num'}`}
            aria-label={k.aria ?? k.label}
            // Keep the cursor in the answer box: don't take the focus away from it.
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => press(k)}
          >
            {k.act === 'back' ? <Delete className="h-5 w-5" aria-hidden="true" /> : k.label}
          </button>
        ))}
      </div>
      <button type="button" className="ws-mk-letters" onPointerDown={(e) => e.preventDefault()} onClick={onUseLetters}>
        <Keyboard className="h-4 w-4" aria-hidden="true" /> ABC · letters
      </button>
    </div>
  );
}
