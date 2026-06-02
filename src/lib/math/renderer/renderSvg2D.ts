import type { Geometry2DFigureSpec } from "../schema/geometry2d";

function esc(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderSvg2D(spec: Geometry2DFigureSpec): string {
  const pts = spec.points;
  const ids = Object.keys(pts);
  if (ids.length === 0) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"></svg>`;
  }

  const xs = ids.map((id) => pts[id][0]);
  const ys = ids.map((id) => pts[id][1]);
  const pad = 1;
  const minX = Math.min(...xs) - pad;
  const maxX = Math.max(...xs) + pad;
  const minY = Math.min(...ys) - pad;
  const maxY = Math.max(...ys) + pad;
  const scale = 60;
  const W = (maxX - minX) * scale;
  const H = (maxY - minY) * scale;

  const proj = (p: [number, number]): [number, number] => [
    (p[0] - minX) * scale,
    (maxY - p[1]) * scale,
  ];

  const parts: string[] = [];

  for (const [a, b] of spec.segments) {
    const A = pts[a];
    const B = pts[b];
    if (!A || !B) continue;
    const [x1, y1] = proj(A);
    const [x2, y2] = proj(B);
    parts.push(
      `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#3a2a4a" stroke-width="2.5" stroke-linecap="round"/>`,
    );
  }

  const showLabels = spec.labels ?? ids;
  for (const id of ids) {
    const [x, y] = proj(pts[id]);
    parts.push(
      `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="3.5" fill="#ff6fa3"/>`,
    );
    if (showLabels.includes(id)) {
      parts.push(
        `<text x="${(x + 8).toFixed(2)}" y="${(y - 8).toFixed(2)}" font-size="16" font-weight="bold" fill="#3a2a4a" font-family="sans-serif">${esc(id)}</text>`,
      );
    }
  }

  for (const m of spec.measurements ?? []) {
    if (m.type === "length" && m.target && m.label && m.target.length >= 2) {
      const a = m.target[0];
      const b = m.target[1];
      if (pts[a] && pts[b]) {
        const mx = (pts[a][0] + pts[b][0]) / 2;
        const my = (pts[a][1] + pts[b][1]) / 2;
        const [x, y] = proj([mx, my]);
        parts.push(
          `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-size="13" fill="#a63367" font-family="sans-serif" text-anchor="middle">${esc(m.label)}</text>`,
        );
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(2)} ${H.toFixed(2)}" width="${W.toFixed(0)}" height="${H.toFixed(0)}">
${parts.join("\n")}
</svg>`;
}
