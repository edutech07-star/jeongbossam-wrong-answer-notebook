// Active schema (used by current pipeline)
export type Geometry2DFigureSpec = {
  kind: "geometry2d";
  figureType: "triangle" | "circle" | "quadrilateral";
  points: Record<string, [number, number]>;
  segments: [string, string][];
  labels?: string[];
  measurements?: Array<{
    type: "length" | "angle";
    target: string;
    label?: string;
    value?: number;
  }>;
};

// Forward-looking schema (richer vertex/edge model, reserved for migration)
export type PlaneGeometryFigure = {
  dimension: "2D";
  shapeType:
    | "triangle"
    | "quadrilateral"
    | "circle"
    | "polygon"
    | "point_line"
    | "angle"
    | "composite_plane";
  vertices?: Record<string, [number, number]>;
  edges?: Array<{
    from: string;
    to: string;
    dashed?: boolean;
    label?: string;
  }>;
  arcs?: Array<{
    id: string;
    center: string;
    radius: number;
    startAngle?: number;
    endAngle?: number;
    label?: string;
  }>;
  measurements?: Array<{
    type: "length" | "area" | "angle";
    target: string;
    value?: number;
    unit?: string;
    label?: string;
  }>;
  view?: {
    showAxes?: boolean;
    scale?: number;
  };
};

export type FunctionGraphFigure = {
  dimension: "2D";
  graphType: "function" | "scatter" | "parametric";
  functions?: Array<{
    expression: string;
    domain?: [number, number];
    label?: string;
    color?: string;
    dashed?: boolean;
  }>;
  points?: Array<{
    id: string;
    coords: [number, number];
    label?: string;
  }>;
  axes: {
    xRange: [number, number];
    yRange: [number, number];
    xTicks?: number[];
    yTicks?: number[];
    xLabel?: string;
    yLabel?: string;
    showGrid?: boolean;
  };
  annotations?: Array<{
    target: string;
    text: string;
  }>;
};
