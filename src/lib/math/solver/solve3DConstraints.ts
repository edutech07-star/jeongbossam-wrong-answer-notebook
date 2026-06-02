import type { Solid3DFigureSpec } from "../schema/solid3d";

export function solve3DConstraints(
  figure: Solid3DFigureSpec,
): Solid3DFigureSpec {
  // TODO: resolve vertex coords from solidType + measurements.
  // Currently passthrough — vertices are computed inside renderers from
  // intent fields (width/depth/height/base/radius).
  return figure;
}
