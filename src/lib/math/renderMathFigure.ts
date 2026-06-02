import type { MathFigureSpec } from "./schema/figure";
import { normalizeFigureSpec } from "./solver/normalizeFigureSpec";
import { buildGeometryGraph } from "./graph/buildGeometryGraph";
import { buildSolidGraph } from "./graph/buildSolidGraph";
import { solve2DConstraints } from "./solver/solve2DConstraints";
import { solve3DConstraints } from "./solver/solve3DConstraints";
import { validate2DFigure } from "./validator/validate2DFigure";
import { validateSolidFigure } from "./validator/validateSolidFigure";
import type { ValidationResult } from "./validator/validate2DFigure";
import { renderTikz2D } from "./renderer/renderTikz2D";
import { renderTikz3DProjected } from "./renderer/renderTikz3DProjected";
import { renderSvg2D } from "./renderer/renderSvg2D";
import { renderSvg3D } from "./renderer/renderSvg3D";
import { wrapTikzDocument } from "./renderer/wrapTikzDocument";

// Pipeline order: normalize → buildGraph → solveConstraints → validate → render.
// GPT 응답은 항상 신뢰할 수 없는 입력으로 취급한다.
// 어떤 렌더러도 raw GPT 출력을 직접 받지 않는다.

export function validateFigureSpec(
  figure: MathFigureSpec | null,
): ValidationResult {
  if (!figure) {
    return { ok: false, errors: ["figure is null"], warnings: [] };
  }
  if (figure.kind === "geometry2d") {
    const solved = solve2DConstraints(buildGeometryGraph(figure));
    return validate2DFigure(solved);
  }
  if (figure.kind === "solid3d") {
    const solved = solve3DConstraints(buildSolidGraph(figure));
    return validateSolidFigure(solved);
  }
  return { ok: false, errors: ["unknown figure kind"], warnings: [] };
}

export function renderMathFigure(figure: MathFigureSpec): string {
  if (figure.kind === "geometry2d") {
    return renderTikz2D(solve2DConstraints(buildGeometryGraph(figure)));
  }
  if (figure.kind === "solid3d") {
    return renderTikz3DProjected(solve3DConstraints(buildSolidGraph(figure)));
  }
  return "";
}

export function renderMathFigureSvg(figure: MathFigureSpec): string {
  if (figure.kind === "geometry2d") {
    return renderSvg2D(solve2DConstraints(buildGeometryGraph(figure)));
  }
  if (figure.kind === "solid3d") {
    return renderSvg3D(solve3DConstraints(buildSolidGraph(figure)));
  }
  return "";
}

export { normalizeFigureSpec, wrapTikzDocument };
