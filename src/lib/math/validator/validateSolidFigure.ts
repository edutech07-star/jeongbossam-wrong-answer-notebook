import type { Solid3DFigureSpec, SolidValidationRule } from "../schema/solid3d";
import type { ValidationResult } from "./validate2DFigure";

export type { SolidValidationRule };

export function validateSolidFigure(figure: Solid3DFigureSpec): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!figure.view) {
    warnings.push("3D figure view missing");
  }

  if (figure.solidType === "prism") {
    if (!figure.base?.sides) errors.push("prism base.sides missing");
    if (!figure.base?.edge) errors.push("prism base.edge missing");
    if (!figure.height) errors.push("prism height missing");
  }

  return { ok: errors.length === 0, errors, warnings };
}
