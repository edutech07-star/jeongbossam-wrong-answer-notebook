import type { Solid3DFigureSpec } from "../schema/solid3d";

export function buildSolidGraph(
  figure: Solid3DFigureSpec,
): Solid3DFigureSpec {
  // TODO: build vertex/edge/face adjacency for constraint solving.
  // Currently passthrough — preserves existing pipeline behavior.
  return figure;
}
