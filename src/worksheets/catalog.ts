// Which subjects each grade has (Grades 1–9) (Lebanese CRDP curriculum), and the units built so far.
import { g6English } from './content/g6-english';
import { g6Math } from './content/g6-math';
import { g6Sciences } from './content/g6-sciences';
import { g6EnglishPresent } from './content/g6-english-present';
import { g6EnglishPast } from './content/g6-english-past';
import { g6EnglishFuture } from './content/g6-english-future';
import { g6EnglishArticles } from './content/g6-english-articles';
import { g6EnglishSentences } from './content/g6-english-sentences';
import { g6MathNumbers } from './content/g6-math-numbers';
import { g6MathDivisibility } from './content/g6-math-divisibility';
import { g6MathDecimals } from './content/g6-math-decimals';
import { g6MathGeometry } from './content/g6-math-geometry';
import { g6MathPerimeterArea } from './content/g6-math-perimeter-area';
import { g6SciencesLiving } from './content/g6-sciences-living';
import { g6SciencesBody } from './content/g6-sciences-body';
import { g6SciencesPlants } from './content/g6-sciences-plants';
import { g6SciencesElectricity } from './content/g6-sciences-electricity';
import { g6SciencesEarth } from './content/g6-sciences-earth';
import { g7Biology } from './content/g7-biology';
import { g7Chemistry } from './content/g7-chemistry';
import { g7English } from './content/g7-english';
import { g7Math } from './content/g7-math';
import { g7Physics } from './content/g7-physics';
import { g7EnglishNouns } from './content/g7-english-nouns';
import { g7EnglishPronouns } from './content/g7-english-pronouns';
import { g7EnglishModals } from './content/g7-english-modals';
import { g7EnglishQuestions } from './content/g7-english-questions';
import { g7EnglishSentences } from './content/g7-english-sentences';
import { g7MathFractionsDecimals } from './content/g7-math-fractions-decimals';
import { g7MathPowers } from './content/g7-math-powers';
import { g7MathProportion } from './content/g7-math-proportion';
import { g7MathAngles } from './content/g7-math-angles';
import { g7MathMeasure } from './content/g7-math-measure';
import { g7BiologyCell } from './content/g7-biology-cell';
import { g7BiologyClassification } from './content/g7-biology-classification';
import { g7BiologyPlantNutrition } from './content/g7-biology-plant-nutrition';
import { g7BiologyFloweringPlants } from './content/g7-biology-flowering-plants';
import { g7BiologyEcosystems } from './content/g7-biology-ecosystems';
import { g7PhysicsMeasurement } from './content/g7-physics-measurement';
import { g7PhysicsMassDensity } from './content/g7-physics-mass-density';
import { g7PhysicsForces } from './content/g7-physics-forces';
import { g7PhysicsMotion } from './content/g7-physics-motion';
import { g7PhysicsHeat } from './content/g7-physics-heat';
import { g7ChemistryParticles } from './content/g7-chemistry-particles';
import { g7ChemistryAir } from './content/g7-chemistry-air';
import { g7ChemistryWater } from './content/g7-chemistry-water';
import { g7ChemistryCombustion } from './content/g7-chemistry-combustion';
import { g7ChemistryChanges } from './content/g7-chemistry-changes';
import { g8Biology } from './content/g8-biology';
import { g8Chemistry } from './content/g8-chemistry';
import { g8English } from './content/g8-english';
import { g8Math } from './content/g8-math';
import { g8Physics } from './content/g8-physics';
import { g8EnglishFuture } from './content/g8-english-future';
import { g8EnglishComparison } from './content/g8-english-comparison';
import { g8EnglishGerunds } from './content/g8-english-gerunds';
import { g8EnglishPhrasal } from './content/g8-english-phrasal';
import { g8EnglishLinking } from './content/g8-english-linking';
import { g8MathPowersRoots } from './content/g8-math-powers-roots';
import { g8MathPythagoras } from './content/g8-math-pythagoras';
import { g8MathInequalities } from './content/g8-math-inequalities';
import { g8MathTriangles } from './content/g8-math-triangles';
import { g8MathStatistics } from './content/g8-math-statistics';
import { g8BiologyDiet } from './content/g8-biology-diet';
import { g8BiologyExcretion } from './content/g8-biology-excretion';
import { g8BiologyReproduction } from './content/g8-biology-reproduction';
import { g8BiologyMicrobes } from './content/g8-biology-microbes';
import { g8BiologyMovement } from './content/g8-biology-movement';
import { g8PhysicsWeight } from './content/g8-physics-weight';
import { g8PhysicsPressure } from './content/g8-physics-pressure';
import { g8PhysicsEnergy } from './content/g8-physics-energy';
import { g8PhysicsSound } from './content/g8-physics-sound';
import { g8PhysicsMagnetism } from './content/g8-physics-magnetism';
import { g8ChemistryPeriodic } from './content/g8-chemistry-periodic';
import { g8ChemistryEquations } from './content/g8-chemistry-equations';
import { g8ChemistrySolutions } from './content/g8-chemistry-solutions';
import { g8ChemistryMetals } from './content/g8-chemistry-metals';
import { g8ChemistryEnvironment } from './content/g8-chemistry-environment';
import { g9Biology } from './content/g9-biology';
import { g9Chemistry } from './content/g9-chemistry';
import { g9English } from './content/g9-english';
import { g9Math } from './content/g9-math';
import { g9Physics } from './content/g9-physics';
import { g9EnglishNarrative } from './content/g9-english-narrative';
import { g9EnglishPassive } from './content/g9-english-passive';
import { g9EnglishWishes } from './content/g9-english-wishes';
import { g9EnglishDeduction } from './content/g9-english-deduction';
import { g9EnglishWords } from './content/g9-english-words';
import { g9MathFactorising } from './content/g9-math-factorising';
import { g9MathThales } from './content/g9-math-thales';
import { g9MathTrigonometry } from './content/g9-math-trigonometry';
import { g9MathCircles } from './content/g9-math-circles';
import { g9MathProbability } from './content/g9-math-probability';
import { g9BiologySenses } from './content/g9-biology-senses';
import { g9BiologyHormones } from './content/g9-biology-hormones';
import { g9BiologyChromosomes } from './content/g9-biology-chromosomes';
import { g9BiologyHeredity } from './content/g9-biology-heredity';
import { g9BiologyEnvironment } from './content/g9-biology-environment';
import { g9PhysicsMotion } from './content/g9-physics-motion';
import { g9PhysicsEquilibrium } from './content/g9-physics-equilibrium';
import { g9PhysicsMechanicalEnergy } from './content/g9-physics-mechanical-energy';
import { g9PhysicsSafety } from './content/g9-physics-safety';
import { g9PhysicsGenerators } from './content/g9-physics-generators';
import { g9ChemistryBonding } from './content/g9-chemistry-bonding';
import { g9ChemistryIonic } from './content/g9-chemistry-ionic';
import { g9ChemistryElectrolysis } from './content/g9-chemistry-electrolysis';
import { g9ChemistryHydrocarbons } from './content/g9-chemistry-hydrocarbons';
import { g9ChemistryMaterials } from './content/g9-chemistry-materials';
import { g1Units } from './content/g1';
import { g2Units } from './content/g2';
import { g3Units } from './content/g3';
import { g4Units } from './content/g4';
import { g5Units } from './content/g5';
import type { Lesson, SubjectId, Unit } from './types';
import { CURRICULUM } from './curriculum';
import { NEW_LESSONS } from './content/new';

export const WORKSHEET_GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  nameAr: string;
  /** Two colours for the subject's accent. */
  accent: [string, string];
  emoji: string;
}

export const SUBJECTS: Record<SubjectId, SubjectInfo> = {
  english: { id: 'english', name: 'English', nameAr: 'اللغة الإنكليزية', accent: ['#b4232c', '#e0565f'], emoji: '📘' },
  math: { id: 'math', name: 'Mathematics', nameAr: 'الرياضيات', accent: ['#1d4ed8', '#5b8cff'], emoji: '📐' },
  sciences: { id: 'sciences', name: 'Sciences', nameAr: 'العلوم', accent: ['#0f766e', '#2dd4bf'], emoji: '🔬' },
  biology: { id: 'biology', name: 'Biology', nameAr: 'علوم الحياة', accent: ['#15803d', '#4ade80'], emoji: '🌿' },
  physics: { id: 'physics', name: 'Physics', nameAr: 'الفيزياء', accent: ['#b45309', '#f59e0b'], emoji: '⚡' },
  chemistry: { id: 'chemistry', name: 'Chemistry', nameAr: 'الكيمياء', accent: ['#7e22ce', '#c084fc'], emoji: '⚗️' },
};

/** Grades 1–6 have one combined Sciences subject; Biology, Physics and Chemistry are separate from Grade 7. */
export function subjectsFor(grade: number): SubjectId[] {
  return grade <= 6 ? ['english', 'math', 'sciences'] : ['english', 'math', 'biology', 'physics', 'chemistry'];
}

/** The worksheets as first built (before the 2026–2027 curriculum check). Lessons are picked from here by id. */
const LEGACY_UNITS: Unit[] = [
  ...g1Units,
  ...g2Units,
  ...g3Units,
  ...g4Units,
  ...g5Units,
  g6English,
  g6EnglishPresent,
  g6EnglishPast,
  g6EnglishFuture,
  g6EnglishArticles,
  g6EnglishSentences,
  g6MathNumbers,
  g6MathDivisibility,
  g6Math,
  g6MathDecimals,
  g6MathGeometry,
  g6MathPerimeterArea,
  g6SciencesLiving,
  g6SciencesBody,
  g6SciencesPlants,
  g6Sciences,
  g6SciencesElectricity,
  g6SciencesEarth,
  g7English,
  g7EnglishNouns,
  g7EnglishPronouns,
  g7EnglishModals,
  g7EnglishQuestions,
  g7EnglishSentences,
  g7Math,
  g7MathFractionsDecimals,
  g7MathPowers,
  g7MathProportion,
  g7MathAngles,
  g7MathMeasure,
  g7BiologyCell,
  g7BiologyClassification,
  g7Biology,
  g7BiologyPlantNutrition,
  g7BiologyFloweringPlants,
  g7BiologyEcosystems,
  g7PhysicsMeasurement,
  g7PhysicsMassDensity,
  g7PhysicsForces,
  g7PhysicsMotion,
  g7PhysicsHeat,
  g7Physics,
  g7ChemistryParticles,
  g7Chemistry,
  g7ChemistryAir,
  g7ChemistryWater,
  g7ChemistryCombustion,
  g7ChemistryChanges,
  g8English,
  g8EnglishFuture,
  g8EnglishComparison,
  g8EnglishGerunds,
  g8EnglishPhrasal,
  g8EnglishLinking,
  g8MathPowersRoots,
  g8Math,
  g8MathInequalities,
  g8MathPythagoras,
  g8MathTriangles,
  g8MathStatistics,
  g8BiologyDiet,
  g8Biology,
  g8BiologyExcretion,
  g8BiologyMovement,
  g8BiologyMicrobes,
  g8BiologyReproduction,
  g8PhysicsWeight,
  g8PhysicsPressure,
  g8PhysicsEnergy,
  g8Physics,
  g8PhysicsSound,
  g8PhysicsMagnetism,
  g8Chemistry,
  g8ChemistryPeriodic,
  g8ChemistryEquations,
  g8ChemistrySolutions,
  g8ChemistryMetals,
  g8ChemistryEnvironment,
  g9EnglishNarrative,
  g9EnglishPassive,
  g9English,
  g9EnglishWishes,
  g9EnglishDeduction,
  g9EnglishWords,
  g9MathFactorising,
  g9Math,
  g9MathThales,
  g9MathTrigonometry,
  g9MathCircles,
  g9MathProbability,
  g9BiologySenses,
  g9Biology,
  g9BiologyHormones,
  g9BiologyChromosomes,
  g9BiologyHeredity,
  g9BiologyEnvironment,
  g9PhysicsMotion,
  g9PhysicsEquilibrium,
  g9PhysicsMechanicalEnergy,
  g9Physics,
  g9PhysicsSafety,
  g9PhysicsGenerators,
  g9ChemistryBonding,
  g9ChemistryIonic,
  g9Chemistry,
  g9ChemistryElectrolysis,
  g9ChemistryHydrocarbons,
  g9ChemistryMaterials,
];

const legacyById = new Map(LEGACY_UNITS.map((u) => [u.id, u]));
const legacyLesson = (unitId: string, lessonId: string): Lesson | undefined => legacyById.get(unitId)?.lessons.find((l) => l.id === lessonId);

const summaryOf = (lessons: Lesson[]) => {
  const t = lessons.map((l) => l.title);
  return t.length <= 1 ? `${t[0] ?? ''}.` : `${t.slice(0, -1).join(', ')} and ${t[t.length - 1]}.`;
};

/** The worksheets of the 2026–2027 curriculum, in the PDFs' order. Lesson keys (`unitId/lessonId`) never change. */
export const UNITS: Unit[] = CURRICULUM.flatMap((entry) =>
  entry.units.flatMap((pu) => {
    const lessons = pu.lessons
      .map((id) => NEW_LESSONS[`${pu.id}/${id}`] ?? legacyLesson(pu.id, id))
      .filter((l): l is Lesson => Boolean(l));
    return lessons.length ? [{ id: pu.id, grade: entry.grade, subject: entry.subject, title: pu.title, summary: summaryOf(lessons), lessons }] : [];
  }),
);

/** Lessons taken out of the curriculum, by unit. Shown only to students who already have a saved score in them. */
export const RETIRED_UNITS: Unit[] = CURRICULUM.flatMap((entry) =>
  entry.units.flatMap((pu) => {
    const lessons = pu.retired.map((id) => legacyLesson(pu.id, id)).filter((l): l is Lesson => Boolean(l));
    const old = legacyById.get(pu.id);
    return lessons.length ? [{ id: pu.id, grade: entry.grade, subject: entry.subject, title: old?.title ?? pu.title, summary: '', lessons }] : [];
  }),
);

export function unitsFor(grade: number, subject: SubjectId): Unit[] {
  return UNITS.filter((u) => u.grade === grade && u.subject === subject);
}

/** Retired lessons this person already solved (a saved score), so their work stays visible. */
export function retiredSolvedFor(grade: number, subject: SubjectId, book: Record<string, number>): Unit[] {
  return RETIRED_UNITS.filter((u) => u.grade === grade && u.subject === subject)
    .map((u) => ({ ...u, lessons: u.lessons.filter((l) => book[`${u.id}/${l.id}`] !== undefined) }))
    .filter((u) => u.lessons.length > 0);
}
