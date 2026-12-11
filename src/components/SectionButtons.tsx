// The dashboard's big buttons: one for every section this person can open.
import { ArrowRight, ClipboardList, GraduationCap, Library, Rainbow, ShieldCheck, type LucideIcon } from 'lucide-react';
import type { UserAccount } from '../types';
import { visibleSections, type AppView } from './TopBar';

const LOOK: Partial<Record<AppView, { icon: LucideIcon; blurb: string; ar: string; from: string; to: string }>> = {
  library: { icon: Library, blurb: 'Stories, quizzes, retelling and the science lab', ar: 'المكتبة', from: '#8B1E24', to: '#d0505a' },
  kgs: { icon: Rainbow, blurb: 'The KG play-and-learn world', ar: 'عالم الروضة', from: '#db2777', to: '#f59e0b' },
  worksheets: { icon: ClipboardList, blurb: 'Lesson rules and interactive sheets, Grades 1–9', ar: 'أوراق العمل', from: '#1d4ed8', to: '#5b8cff' },
  teacher: { icon: GraduationCap, blurb: 'Marks and class results', ar: 'مساحة المعلّم', from: '#0f766e', to: '#2dd4bf' },
  admin: { icon: ShieldCheck, blurb: 'Accounts, grades and content', ar: 'الإدارة', from: '#475569', to: '#94a3b8' },
};

export function SectionButtons({ user, onNavigate }: { user: UserAccount; onNavigate: (view: AppView) => void }) {
  const items = visibleSections(user).filter((s) => s.id !== 'profile' && LOOK[s.id]);
  if (!items.length) return null;
  return (
    <nav aria-label="Sections" className="rise mb-6" style={{ animationDelay: '40ms' }}>
      <ul className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))]">
        {items.map((s) => {
          const look = LOOK[s.id]!;
          const Icon = look.icon;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onNavigate(s.id)}
                className="section-btn surface-card group flex h-full w-full items-center gap-4 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2"
              >
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                  style={{ background: `linear-gradient(135deg, ${look.from}, ${look.to})` }}
                >
                  <Icon className="h-7 w-7" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <span className="font-display text-lg font-bold text-slate-900">{s.label.replace(/\s*🌈$/, '')}</span>
                    <span lang="ar" dir="rtl" className="font-arabic text-sm text-slate-500">{look.ar}</span>
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-slate-600">{look.blurb}</span>
                </span>
                <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-700" />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
