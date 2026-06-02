import type { Solid3DFigureSpec } from "../schema/solid3d";

const COS30 = Math.cos(Math.PI / 6);
const SIN30 = Math.sin(Math.PI / 6);
const ELLIPSE_RX_RATIO = COS30 * Math.SQRT2;
const ELLIPSE_RY_RATIO = SIN30 * Math.SQRT2;

function iso(x: number, y: number, z: number): [number, number] {
  return [(x - y) * COS30, (x + y) * SIN30 + z];
}

function esc(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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

function unsupportedSvg(label: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 80"><text x="120" y="48" text-anchor="middle" fill="#8a7a96" font-family="sans-serif" font-size="14">${esc(label)} 도형은 아직 그리지 못해요</text></svg>`;
}

type Edge = { a: string; b: string; hidden: boolean };

function buildVertexModel(
  spec: Solid3DFigureSpec,
): { vertices: Record<string, [number, number, number]>; edges: Edge[] } | null {
  if (spec.solidType === "cube" || spec.solidType === "cuboid") {
    const w = spec.width ?? 4;
    const d = spec.depth ?? w;
    const h = spec.height ?? w;
    const vertices = cuboidVertices(w, d, h);
    const hiddenSet = new Set(["AD", "DC", "DH"]);
    const baseE: Array<[string, string]> = [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]];
    const topE: Array<[string, string]> = [["E", "F"], ["F", "G"], ["G", "H"], ["H", "E"]];
    const vertE: Array<[string, string]> = [["A", "E"], ["B", "F"], ["C", "G"], ["D", "H"]];
    const edges: Edge[] = [...baseE, ...topE, ...vertE].map(([a, b]) => ({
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

function emitVertexSvg(
  vertices: Record<string, [number, number, number]>,
  edges: Edge[],
  spec: Solid3DFigureSpec,
): string {
  const projected: Record<string, [number, number]> = {};
  for (const [id, v] of Object.entries(vertices)) {
    projected[id] = iso(v[0], v[1], v[2]);
  }
  const xs = Object.values(projected).map((p) => p[0]);
  const ys = Object.values(projected).map((p) => p[1]);
  const pad = 0.5;
  const minX = Math.min(...xs) - pad;
  const maxX = Math.max(...xs) + pad;
  const minY = Math.min(...ys) - pad;
  const maxY = Math.max(...ys) + pad;
  const scale = 40;
  const W = (maxX - minX) * scale;
  const H = (maxY - minY) * scale;

  const proj = (p: [number, number]): [number, number] => [
    (p[0] - minX) * scale,
    (maxY - p[1]) * scale,
  ];

  const dashed = spec.view?.hiddenLineStyle === "dashed";
  const parts: string[] = [];

  for (const e of edges) {
    const [x1, y1] = proj(projected[e.a]);
    const [x2, y2] = proj(projected[e.b]);
    const attrs = e.hidden && dashed
      ? `stroke="#8a7a96" stroke-dasharray="6,4"`
      : `stroke="#3a2a4a"`;
    parts.push(
      `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" ${attrs} stroke-width="2" stroke-linecap="round"/>`,
    );
  }

  const showLabels = spec.labels ?? Object.keys(vertices);
  for (const id of Object.keys(vertices)) {
    if (!showLabels.includes(id)) continue;
    const [x, y] = proj(projected[id]);
    parts.push(
      `<text x="${(x + 6).toFixed(2)}" y="${(y - 6).toFixed(2)}" font-size="14" font-weight="bold" fill="#a63367" font-family="sans-serif">${esc(id)}</text>`,
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(2)} ${H.toFixed(2)}" width="${W.toFixed(0)}" height="${H.toFixed(0)}">
${parts.join("\n")}
</svg>`;
}

function emitCircularSvg(
  spec: Solid3DFigureSpec,
  bbox: { minX: number; maxX: number; minY: number; maxY: number },
  draw: (
    proj: (mx: number, my: number) => [number, number],
    scale: number,
    dashed: boolean,
  ) => string[],
): string {
  const pad = 0.5;
  const minX = bbox.minX - pad;
  const maxX = bbox.maxX + pad;
  const minY = bbox.minY - pad;
  const maxY = bbox.maxY + pad;
  const scale = 40;
  const W = (maxX - minX) * scale;
  const H = (maxY - minY) * scale;
  const proj = (mx: number, my: number): [number, number] => [
    (mx - minX) * scale,
    (maxY - my) * scale,
  ];
  const dashed = spec.view?.hiddenLineStyle === "dashed";
  const parts = draw(proj, scale, dashed);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(2)} ${H.toFixed(2)}" width="${W.toFixed(0)}" height="${H.toFixed(0)}">
${parts.join("\n")}
</svg>`;
}

function renderCylinder(spec: Solid3DFigureSpec): string {
  const r = spec.radius ?? 3;
  const h = spec.height ?? 5;
  const rx = r * ELLIPSE_RX_RATIO;
  const ry = r * ELLIPSE_RY_RATIO;

  return emitCircularSvg(
    spec,
    { minX: -rx, maxX: rx, minY: -ry, maxY: h + ry },
    (proj, scale, dashed) => {
      const [cxB, cyB] = proj(0, 0);
      const [cxT, cyT] = proj(0, h);
      const rxS = rx * scale;
      const ryS = ry * scale;
      const backAttrs = dashed
        ? `stroke="#8a7a96" stroke-dasharray="6,4"`
        : `stroke="#3a2a4a"`;
      return [
        `<path d="M ${(cxB - rxS).toFixed(2)} ${cyB.toFixed(2)} A ${rxS.toFixed(2)} ${ryS.toFixed(2)} 0 0 1 ${(cxB + rxS).toFixed(2)} ${cyB.toFixed(2)}" fill="none" stroke="#3a2a4a" stroke-width="2"/>`,
        `<path d="M ${(cxB - rxS).toFixed(2)} ${cyB.toFixed(2)} A ${rxS.toFixed(2)} ${ryS.toFixed(2)} 0 0 0 ${(cxB + rxS).toFixed(2)} ${cyB.toFixed(2)}" fill="none" ${backAttrs} stroke-width="2"/>`,
        `<ellipse cx="${cxT.toFixed(2)}" cy="${cyT.toFixed(2)}" rx="${rxS.toFixed(2)}" ry="${ryS.toFixed(2)}" fill="none" stroke="#3a2a4a" stroke-width="2"/>`,
        `<line x1="${(cxB - rxS).toFixed(2)}" y1="${cyB.toFixed(2)}" x2="${(cxT - rxS).toFixed(2)}" y2="${cyT.toFixed(2)}" stroke="#3a2a4a" stroke-width="2" stroke-linecap="round"/>`,
        `<line x1="${(cxB + rxS).toFixed(2)}" y1="${cyB.toFixed(2)}" x2="${(cxT + rxS).toFixed(2)}" y2="${cyT.toFixed(2)}" stroke="#3a2a4a" stroke-width="2" stroke-linecap="round"/>`,
      ];
    },
  );
}

function renderCone(spec: Solid3DFigureSpec): string {
  const r = spec.radius ?? 3;
  const h = spec.height ?? 5;
  const rx = r * ELLIPSE_RX_RATIO;
  const ry = r * ELLIPSE_RY_RATIO;

  return emitCircularSvg(
    spec,
    { minX: -rx, maxX: rx, minY: -ry, maxY: h },
    (proj, scale, dashed) => {
      const [cxB, cyB] = proj(0, 0);
      const [aX, aY] = proj(0, h);
      const rxS = rx * scale;
      const ryS = ry * scale;
      const backAttrs = dashed
        ? `stroke="#8a7a96" stroke-dasharray="6,4"`
        : `stroke="#3a2a4a"`;
      return [
        `<path d="M ${(cxB - rxS).toFixed(2)} ${cyB.toFixed(2)} A ${rxS.toFixed(2)} ${ryS.toFixed(2)} 0 0 1 ${(cxB + rxS).toFixed(2)} ${cyB.toFixed(2)}" fill="none" stroke="#3a2a4a" stroke-width="2"/>`,
        `<path d="M ${(cxB - rxS).toFixed(2)} ${cyB.toFixed(2)} A ${rxS.toFixed(2)} ${ryS.toFixed(2)} 0 0 0 ${(cxB + rxS).toFixed(2)} ${cyB.toFixed(2)}" fill="none" ${backAttrs} stroke-width="2"/>`,
        `<line x1="${(cxB - rxS).toFixed(2)}" y1="${cyB.toFixed(2)}" x2="${aX.toFixed(2)}" y2="${aY.toFixed(2)}" stroke="#3a2a4a" stroke-width="2" stroke-linecap="round"/>`,
        `<line x1="${(cxB + rxS).toFixed(2)}" y1="${cyB.toFixed(2)}" x2="${aX.toFixed(2)}" y2="${aY.toFixed(2)}" stroke="#3a2a4a" stroke-width="2" stroke-linecap="round"/>`,
      ];
    },
  );
}

function renderSphere(spec: Solid3DFigureSpec): string {
  const r = spec.radius ?? 3;
  const rx = r * ELLIPSE_RX_RATIO;
  const ry = r * ELLIPSE_RY_RATIO;

  return emitCircularSvg(
    spec,
    { minX: -r, maxX: r, minY: -r, maxY: r },
    (proj, scale, dashed) => {
      const [cx, cy] = proj(0, 0);
      const rS = r * scale;
      const rxS = rx * scale;
      const ryS = ry * scale;
      const backAttrs = dashed
        ? `stroke="#8a7a96" stroke-dasharray="6,4"`
        : `stroke="#3a2a4a"`;
      return [
        `<path d="M ${(cx - rxS).toFixed(2)} ${cy.toFixed(2)} A ${rxS.toFixed(2)} ${ryS.toFixed(2)} 0 0 0 ${(cx + rxS).toFixed(2)} ${cy.toFixed(2)}" fill="none" ${backAttrs} stroke-width="1.5"/>`,
        `<path d="M ${(cx - rxS).toFixed(2)} ${cy.toFixed(2)} A ${rxS.toFixed(2)} ${ryS.toFixed(2)} 0 0 1 ${(cx + rxS).toFixed(2)} ${cy.toFixed(2)}" fill="none" stroke="#3a2a4a" stroke-width="1.5"/>`,
        `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${rS.toFixed(2)}" fill="none" stroke="#3a2a4a" stroke-width="2"/>`,
      ];
    },
  );
}

export function renderSvg3D(spec: Solid3DFigureSpec): string {
  const vertexModel = buildVertexModel(spec);
  if (vertexModel) return emitVertexSvg(vertexModel.vertices, vertexModel.edges, spec);
  if (spec.solidType === "cylinder") return renderCylinder(spec);
  if (spec.solidType === "cone") return renderCone(spec);
  if (spec.solidType === "sphere") return renderSphere(spec);
  return unsupportedSvg(spec.solidType);
}
