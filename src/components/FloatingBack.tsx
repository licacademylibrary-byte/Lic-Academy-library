// The site-wide Back button: fixed in the bottom-left corner, visible while scrolling.
import { ArrowLeft } from 'lucide-react';

export function FloatingBack({ onBack }: { onBack: () => void }) {
  return (
    <button
      type="button"
      onClick={onBack}
      aria-label="Go back"
      className="floating-back fixed z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-200 bg-white/95 pl-3.5 pr-5 text-sm font-bold text-slate-800 shadow-lg backdrop-blur-sm transition hover:bg-white hover:shadow-xl active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24] focus-visible:ring-offset-2"
      style={{
        left: 'max(16px, env(safe-area-inset-left))',
        bottom: 'max(16px, calc(env(safe-area-inset-bottom) + 8px))',
      }}
    >
      <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8B1E24] text-white">
        <ArrowLeft className="h-4.5 w-4.5" />
      </span>
      Back
    </button>
  );
}
