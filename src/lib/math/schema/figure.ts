import type {
  Geometry2DFigureSpec,
  PlaneGeometryFigure,
  FunctionGraphFigure,
} from "./geometry2d";
import type {
  Solid3DFigureSpec,
  SolidGeometryFigure,
} from "./solid3d";

// Active schema (used by current pipeline)
export type MathFigureSpec = Geometry2DFigureSpec | Solid3DFigureSpec;

// Forward-looking schema (richer vertex/edge model, reserved for migration)
export type MathFigure =
  | PlaneGeometryFigure
  | FunctionGraphFigure
  | SolidGeometryFigure;

export type NormalizedFigureResult = {
  figure: MathFigureSpec | null;
  warnings: string[];
};

export type RenderedFigure = {
  svg: string;
  warnings: string[];
};

export type {
  Geometry2DFigureSpec,
  Solid3DFigureSpec,
  PlaneGeometryFigure,
  FunctionGraphFigure,
  SolidGeometryFigure,
};
