// School levels. Kindergarten is stored as negative numbers so it sorts before Grade 1:
// KG1 = -3, KG2 = -2, KG3 = -1, then Grades 1–9.
export const KG_LEVELS = [-3, -2, -1] as const;
export const SCHOOL_GRADES = [-3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const MIN_GRADE = -3;
export const MAX_GRADE = 9;

export const isKg = (g: number | null | undefined): boolean => g !== null && g !== undefined && g < 0;

const AR_KG = ['الروضة الأولى', 'الروضة الثانية', 'الروضة الثالثة'];

/** "KG1" … "KG3", "Grade 1" … "Grade 9"; Arabic: "الروضة الأولى" … , "الصف 1" … */
export function gradeLabel(g: number | null | undefined, arabic = false): string {
  if (g === null || g === undefined) return '';
  if (g < 0) return arabic ? AR_KG[g + 3] : `KG${g + 4}`;
  return arabic ? `الصف ${g}` : `Grade ${g}`;
}

/** The grades an account manages: an admin's scope, or null for every grade. */
/** Grades an admin manages or a teacher teaches (null = every grade). */
export function managedGrades(user: { role: string; scope?: string | null } | null | undefined): number[] | null {
  if (!user || (user.role !== 'admin' && user.role !== 'teacher') || !user.scope) return null;
  const list = user.scope.split(',').map((x) => Number(x.trim())).filter((n) => Number.isInteger(n));
  return list.length ? list : null;
}

/** The levels a student can open: their own grade plus extra grades the school gave them (stored in scope).
 * Only content access: the server ignores a student's scope, so it never gives staff rights. */
export function studentGrades(user: { role: string; grade?: number | null; scope?: string | null } | null | undefined): number[] | null {
  if (!user || user.role !== 'student') return null;
  // A student let into this copy of the old library gets every grade (set by the library gate in App.tsx).
  if ((globalThis as { __licAllGrades?: boolean }).__licAllGrades) {
    const every: number[] = [];
    for (let n = MIN_GRADE; n <= MAX_GRADE; n++) if (n !== 0) every.push(n);
    return every;
  }
  const extra = (user.scope ?? '').split(',').map((x) => Number(x.trim())).filter((n) => Number.isInteger(n) && n !== 0 && n >= MIN_GRADE && n <= MAX_GRADE);
  const all = [...new Set([...(user.grade !== null && user.grade !== undefined ? [user.grade] : []), ...extra])].sort((a, b) => a - b);
  return all.length ? all : null;
}

/** "KG", "Grades 1–3", "Grades 4–9", "KG1 & Grade 2" … for a list of grades. */
export function gradesLabel(grades: number[]): string {
  const g = [...grades].sort((a, b) => a - b);
  const kg = g.filter((x) => x < 0);
  const school = g.filter((x) => x > 0);
  const parts: string[] = [];
  if (kg.length === 3) parts.push('KG');
  else parts.push(...kg.map((x) => gradeLabel(x)));
  if (school.length) {
    const contiguous = school.every((x, i) => i === 0 || x === school[i - 1] + 1);
    parts.push(school.length === 1 ? `Grade ${school[0]}` : contiguous ? `Grades ${school[0]}–${school[school.length - 1]}` : `Grades ${school.join(', ')}`);
  }
  return parts.join(' & ');
}
