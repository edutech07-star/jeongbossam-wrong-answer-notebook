// Active schema (used by current pipeline)
export type Solid3DFigureSpec = {
  kind: "solid3d";
  solidType:
    | "prism"
    | "cube"
    | "cuboid"
    | "pyramid"
    | "cylinder"
    | "cone"
    | "sphere";
  base?: {
    type?: "regular";
    sides?: number;
    edge?: number;
  };
  width?: number;
  depth?: number;
  height?: number;
  radius?: number;
  labels?: string[];
  view?: {
    projection: "isometric" | "oblique";
    hiddenLineStyle: "dashed" | "none";
  };
};

// Forward-looking schema (richer vertex/edge/face model, reserved for migration)
export type SolidGeometryFigure = {
  dimension: "3D";
  solidType:
    | "cube"
    | "cuboid"
    | "prism"
    | "pyramid"
    | "cylinder"
    | "cone"
    | "sphere"
    | "composite_solid";
  vertices?: Record<string, [number, number, number]>;
  edges?: Array<{
    from: string;
    to: string;
    visible?: boolean;
    dashed?: boolean;
  }>;
  faces?: Array<{
    id: string;
    vertices: string[];
    visible?: boolean;
    shaded?: boolean;
  }>;
  measurements?: Array<{
    type: "length" | "area" | "volume" | "angle";
    target: string;
    value?: number;
    unit?: string;
    label?: string;
  }>;
  view: {
    projection: "isometric" | "oblique" | "perspective";
    camera?: [number, number, number];
    hiddenLineStyle?: "dashed" | "none";
  };
};

export type SolidValidationRule =
  | "VERTICES_EXIST"
  | "EDGES_CONNECT_VALID_VERTICES"
  | "FACES_CLOSED"
  | "HIDDEN_EDGES_DASHED"
  | "MEASUREMENTS_MATCH_SOLID"
  | "VOLUME_FORMULA_CONSISTENT"
  | "SURFACE_AREA_FORMULA_CONSISTENT"
  | "VIEW_NOT_AMBIGUOUS";
