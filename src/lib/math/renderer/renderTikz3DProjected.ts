import type { Solid3DFigureSpec } from "../schema/solid3d";

const COS30 = Math.cos(Math.PI / 6);
const SIN30 = Math.sin(Math.PI / 6);
const ELLIPSE_RX_RATIO = COS30 * Math.SQRT2;
const ELLIPSE_RY_RATIO = SIN30 * Math.SQRT2;

function iso(x: number, y: number, z: number): [number, number] {
  return [(x - y) * COS30, (x + y) * SIN30 + z];
}

function fmt(n: number): string {
  return n.toFixed(3);
}

function cuboidVertices(
  w: number,
  d: number,
  h: number,
): Record<string, [number, number, number]> {
  return {
    A: [0, 0, 0], B: [w, 0, 0], C: [w, d, 0], D: [0, d, 0],
    E: [0, 0, h], F: [w, 0, h], G: [w, d, h], H: [0, d, h],
  };
}

function prismVertices(
  sides: number,
  edge: number,
  height: number,
): Record<string, [number, number, number]> {
  const result: Record<string, [number, number, number]> = {};
  const labels = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
  const radius = edge / (2 * Math.sin(Math.PI / sides));
  for (let i = 0; i < sides; i++) {
    const ang = (2 * Math.PI * i) / sides - Math.PI / 2;
    const x = radius * Math.cos(ang);
    const y = radius * Math.sin(ang);
    result[labels[i]] = [x, y, 0];
    result[labels[i + sides]] = [x, y, height];
  }
  return result;
}

function pyramidVertices(
  sides: number,
  edge: number,
  height: number,
): Record<string, [number, number, number]> {
  const result: Record<string, [number, number, number]> = {};
  const labels = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
  const radius = edge / (2 * Math.sin(Math.PI / sides));
  for (let i = 0; i < sides; i++) {
    const ang = (2 * Math.PI * i) / sides - Math.PI / 2;
    result[labels[i]] = [radius * Math.cos(ang), radius * Math.sin(ang), 0];
  }
  result[labels[sides]] = [0, 0, height];
  return result;
}

type Edge = { a: string; b: string; hidden: boolean };

function vertexModel(
  spec: Solid3DFigureSpec,
): { vertices: Record<string, [number, number, number]>; edges: Edge[] } | null {
  if (spec.solidType === "cube" || spec.solidType === "cuboid") {
    const w = spec.width ?? 4;
    const d = spec.depth ?? w;
    const h = spec.height ?? w;
    const vertices = cuboidVertices(w, d, h);
    const hiddenSet = new Set(["AD", "DC", "DH"]);
    const allEdges: Array<[string, string]> = [
      ["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"],
      ["E", "F"], ["F", "G"], ["G", "H"], ["H", "E"],
      ["A", "E"], ["B", "F"], ["C", "G"], ["D", "H"],
    ];
    const edges: Edge[] = allEdges.map(([a, b]) => ({
      a,
      b,
      hidden: hiddenSet.has(a + b) || hiddenSet.has(b + a),
    }));
    return { vertices, edges };
  }

  if (spec.solidType === "prism") {
    const sides = spec.base?.sides ?? 3;
    const edge = spec.base?.edge ?? 4;
    const h = spec.height ?? 6;
    const vertices = prismVertices(sides, edge, h);
    const lbls = Object.keys(vertices);
    const base = lbls.slice(0, sides);
    const top = lbls.slice(sides);
    let backIdx = 0;
    for (let i = 1; i < sides; i++) {
      if (vertices[base[i]][1] > vertices[base[backIdx]][1]) backIdx = i;
    }
    const backB = base[backIdx];
    const backT = top[backIdx];
    const prevB = base[(backIdx - 1 + sides) % sides];
    const nextB = base[(backIdx + 1) % sides];
    const prevT = top[(backIdx - 1 + sides) % sides];
    const nextT = top[(backIdx + 1) % sides];
    const hiddenKeys = new Set([
      backB + prevB, backB + nextB, backT + prevT, backT + nextT, backB + backT,
    ]);
    const isH = (a: string, b: string) =>
      hiddenKeys.has(a + b) || hiddenKeys.has(b + a);
    const edges: Edge[] = [
      ...base.map((l, i) => {
        const n = base[(i + 1) % sides];
        return { a: l, b: n, hidden: isH(l, n) };
      }),
      ...top.map((l, i) => {
        const n = top[(i + 1) % sides];
        return { a: l, b: n, hidden: isH(l, n) };
      }),
      ...base.map((l, i) => ({ a: l, b: top[i], hidden: isH(l, top[i]) })),
    ];
    return { vertices, edges };
  }

  if (spec.solidType === "pyramid") {
    const sides = spec.base?.sides ?? 4;
    const edge = spec.base?.edge ?? 4;
    const h = spec.height ?? 6;
    const vertices = pyramidVertices(sides, edge, h);
    const lbls = Object.keys(vertices);
    const base = lbls.slice(0, sides);
    const apex = lbls[sides];
    let backIdx = 0;
    for (let i = 1; i < sides; i++) {
      if (vertices[base[i]][1] > vertices[base[backIdx]][1]) backIdx = i;
    }
    const backV = base[backIdx];
    const prevV = base[(backIdx - 1 + sides) % sides];
    const nextV = base[(backIdx + 1) % sides];
    const hiddenKeys = new Set([backV + prevV, backV + nextV, backV + apex]);
    const isH = (a: string, b: string) =>
      hiddenKeys.has(a + b) || hiddenKeys.has(b + a);
    const edges: Edge[] = [
      ...base.map((l, i) => {
        const n = base[(i + 1) % sides];
        return { a: l, b: n, hidden: isH(l, n) };
      }),
      ...base.map((l) => ({ a: l, b: apex, hidden: isH(l, apex) })),
    ];
    return { vertices, edges };
  }

  return null;
}

function appendVertexTikz(
  lines: string[],
  vertices: Record<string, [number, number, number]>,
  edges: Edge[],
  spec: Solid3DFigureSpec,
): void {
  for (const [name, [x, y, z]] of Object.entries(vertices)) {
    const [sx, sy] = iso(x, y, z);
    lines.push(`\\coordinate (${name}) at (${fmt(sx)}, ${fmt(sy)});`);
  }
  const dashed = spec.view?.hiddenLineStyle === "dashed";
  for (const e of edges) {
    const style = e.hidden && dashed ? "[dashed]" : "";
    lines.push(`\\draw${style} (${e.a}) -- (${e.b});`);
  }
  const showLabels = spec.labels ?? Object.keys(vertices);
  for (const label of showLabels) {
    lines.push(`\\node[above right] at (${label}) {${label}};`);
  }
}

function appendCylinderTikz(lines: string[], spec: Solid3DFigureSpec): void {
  const r = spec.radius ?? 3;
  const h = spec.height ?? 5;
  const dashed = spec.view?.hiddenLineStyle === "dashed";
  const rx = r * ELLIPSE_RX_RATIO;
  const ry = r * ELLIPSE_RY_RATIO;
  const backStyle = dashed ? "[dashed]" : "";
  lines.push(`\\draw (0, ${fmt(h)}) ellipse (${fmt(rx)} and ${fmt(ry)});`);
  lines.push(`\\draw (${fmt(rx)}, 0) arc (0:-180:${fmt(rx)} and ${fmt(ry)});`);
  lines.push(`\\draw${backStyle} (${fmt(rx)}, 0) arc (0:180:${fmt(rx)} and ${fmt(ry)});`);
  lines.push(`\\draw (${fmt(-rx)}, 0) -- (${fmt(-rx)}, ${fmt(h)});`);
  lines.push(`\\draw (${fmt(rx)}, 0) -- (${fmt(rx)}, ${fmt(h)});`);
}

function appendConeTikz(lines: string[], spec: Solid3DFigureSpec): void {
  const r = spec.radius ?? 3;
  const h = spec.height ?? 5;
  const dashed = spec.view?.hiddenLineStyle === "dashed";
  const rx = r * ELLIPSE_RX_RATIO;
  const ry = r * ELLIPSE_RY_RATIO;
  const backStyle = dashed ? "[dashed]" : "";
  lines.push(`\\draw (${fmt(rx)}, 0) arc (0:-180:${fmt(rx)} and ${fmt(ry)});`);
  lines.push(`\\draw${backStyle} (${fmt(rx)}, 0) arc (0:180:${fmt(rx)} and ${fmt(ry)});`);
  lines.push(`\\draw (${fmt(-rx)}, 0) -- (0, ${fmt(h)});`);
  lines.push(`\\draw (${fmt(rx)}, 0) -- (0, ${fmt(h)});`);
}

function appendSphereTikz(lines: string[], spec: Solid3DFigureSpec): void {
  const r = spec.radius ?? 3;
  const dashed = spec.view?.hiddenLineStyle === "dashed";
  const rx = r * ELLIPSE_RX_RATIO;
  const ry = r * ELLIPSE_RY_RATIO;
  const backStyle = dashed ? "[dashed]" : "";
  lines.push(`\\draw (0, 0) circle (${fmt(r)});`);
  lines.push(`\\draw (${fmt(rx)}, 0) arc (0:-180:${fmt(rx)} and ${fmt(ry)});`);
  lines.push(`\\draw${backStyle} (${fmt(rx)}, 0) arc (0:180:${fmt(rx)} and ${fmt(ry)});`);
}

export function renderTikz3DProjected(spec: Solid3DFigureSpec): string {
  const lines: string[] = ["\\begin{tikzpicture}[scale=1]"];
  const vm = vertexModel(spec);
  if (vm) {
    appendVertexTikz(lines, vm.vertices, vm.edges, spec);
  } else if (spec.solidType === "cylinder") {
    appendCylinderTikz(lines, spec);
  } else if (spec.solidType === "cone") {
    appendConeTikz(lines, spec);
  } else if (spec.solidType === "sphere") {
    appendSphereTikz(lines, spec);
  } else {
    lines.push(`% TODO: render ${spec.solidType}`);
  }
  lines.push("\\end{tikzpicture}");
  return lines.join("\n");
}
