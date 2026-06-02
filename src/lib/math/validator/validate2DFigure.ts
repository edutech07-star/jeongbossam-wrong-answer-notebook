import type { Geometry2DFigureSpec } from "../schema/geometry2d";

export type ValidationResult = {
  ok: boolean;
  errors: string[];
  warnings: string[];
};

export function validate2DFigure(figure: Geometry2DFigureSpec): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!figure.points || Object.keys(figure.points).length === 0) {
    errors.push("2D figure has no points");
  }

  for (const [name, point] of Object.entries(figure.points ?? {})) {
    if (!point.every(Number.isFinite)) {
      errors.push(`Invalid 2D point: ${name}`);
    }
  }

  for (const [a, b] of figure.segments ?? []) {
    if (!figure.points[a] || !figure.points[b]) {
      warnings.push(`Segment references missing point: ${a}-${b}`);
    }
  }

  return { ok: errors.length === 0, errors, warnings };
}
