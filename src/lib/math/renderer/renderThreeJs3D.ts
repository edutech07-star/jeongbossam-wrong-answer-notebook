import type { SolidGeometryFigure } from "../schema/solid3d";

export type ThreeJsScene = {
  vertices: Array<[number, number, number]>;
  edges: Array<[number, number]>;
  faces: Array<number[]>;
};

export function renderThreeJs3D(figure: SolidGeometryFigure): ThreeJsScene {
  // TODO: convert SolidGeometryFigure into a Three.js scene description
  // (vertex array + edge index pairs + face index lists) for interactive web preview.
  throw new Error("renderThreeJs3D not implemented");
}
