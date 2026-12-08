// Extra worksheet diagrams, one file per unit group. Each file exports a Record<string, FigureDef>.
import type { FigureDef } from '../figures';
import { g7BiologyFigures } from './g7-biology';
import { g7ChemistryFigures } from './g7-chemistry';
import { g7MathFigures } from './g7-math';
import { g7PhysicsFigures } from './g7-physics';
import { g8BiologyFigures } from './g8-biology';
import { g8ChemistryFigures } from './g8-chemistry';
import { g8MathFigures } from './g8-math';
import { g8PhysicsFigures } from './g8-physics';

export const EXTRA_FIGURES: Record<string, FigureDef> = {
  ...g7MathFigures,
  ...g7BiologyFigures,
  ...g7PhysicsFigures,
  ...g7ChemistryFigures,
  ...g8MathFigures,
  ...g8BiologyFigures,
  ...g8PhysicsFigures,
  ...g8ChemistryFigures,
};
