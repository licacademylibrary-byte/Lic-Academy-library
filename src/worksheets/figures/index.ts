// Extra worksheet diagrams, one file per unit group. Each file exports a Record<string, FigureDef>.
import type { FigureDef } from '../figures';
import { g7BiologyFigures } from './g7-biology';
import { g7ChemistryFigures } from './g7-chemistry';
import { g7MathFigures } from './g7-math';
import { g7PhysicsFigures } from './g7-physics';

export const EXTRA_FIGURES: Record<string, FigureDef> = {
  ...g7MathFigures,
  ...g7BiologyFigures,
  ...g7PhysicsFigures,
  ...g7ChemistryFigures,
};
