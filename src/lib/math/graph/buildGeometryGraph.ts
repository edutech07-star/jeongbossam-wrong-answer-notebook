import type { Geometry2DFigureSpec } from "../schema/geometry2d";

export function buildGeometryGraph(
  figure: Geometry2DFigureSpec,
): Geometry2DFigureSpec {
  // TODO: build adjacency/graph form for constraint solving.
  // Currently passthrough — preserves existing pipeline behavior.
  return figure;
}
