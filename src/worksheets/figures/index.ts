// Extra worksheet diagrams, one file per unit group. Each file exports a Record<string, FigureDef>.
import type { FigureDef } from '../figures';
import { g6MathFigures } from './g6-math';
import { g6SciencesFigures } from './g6-sciences';
import { g7BiologyFigures } from './g7-biology';
import { g7ChemistryFigures } from './g7-chemistry';
import { g7MathFigures } from './g7-math';
import { g7PhysicsFigures } from './g7-physics';
import { g8BiologyFigures } from './g8-biology';
import { g8ChemistryFigures } from './g8-chemistry';
import { g8MathFigures } from './g8-math';
import { g8PhysicsFigures } from './g8-physics';
import { g9BiologyFigures } from './g9-biology';
import { g9ChemistryFigures } from './g9-chemistry';
import { g9MathFigures } from './g9-math';
import { g9PhysicsFigures } from './g9-physics';

export const EXTRA_FIGURES: Record<string, FigureDef> = {
  ...g6MathFigures,
  ...g6SciencesFigures,
  ...g7MathFigures,
  ...g7BiologyFigures,
  ...g7PhysicsFigures,
  ...g7ChemistryFigures,
  ...g8MathFigures,
  ...g8BiologyFigures,
  ...g8PhysicsFigures,
  ...g8ChemistryFigures,
  ...g9MathFigures,
  ...g9BiologyFigures,
  ...g9PhysicsFigures,
  ...g9ChemistryFigures,
};
