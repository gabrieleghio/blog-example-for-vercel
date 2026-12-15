import type { Topic } from "@/content/types";

// Draws a small hill as nested contour lines. The same seed always gives the
// same hill, so each post gets its own cover without any image files.

export const COVER_WIDTH = 800;
export const COVER_HEIGHT = 450;

const RINGS = 9;
const POINTS = 24;

type Point = [x: number, y: number];

export const coverPalettes: Record<
  Topic,
  { ground: string; tint: string; line: string }
> = {
  walking: { ground: "#d3e3c8", tint: "#2f7350", line: "#1c4d38" },
  mapmaking: { ground: "#cde2ea", tint: "#1f6d92", line: "#144a66" },
  "field-kit": { ground: "#f1dfb6", tint: "#c4622b", line: "#7f3c18" },
};

function createRandom(seed: string) {
  let state = 2166136261;
  for (const char of seed) {
    state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  }
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const format = ([x, y]: Point) => `${Math.round(x)} ${Math.round(y)}`;
const midpoint = (a: Point, b: Point): Point => [
  (a[0] + b[0]) / 2,
  (a[1] + b[1]) / 2,
];

function closedCurve(points: Point[]): string {
  const start = midpoint(points[points.length - 1], points[0]);
  const curves = points.map((point, i) => {
    const next = points[(i + 1) % points.length];
    return `Q${format(point)} ${format(midpoint(point, next))}`;
  });
  return `M${format(start)}${curves.join("")}Z`;
}

function openCurve(points: Point[]): string {
  const last = points[points.length - 1];
  const curves = points
    .slice(1, -1)
    .map((point, i) => `Q${format(point)} ${format(midpoint(point, points[i + 2]))}`);
  return `M${format(points[0])}${curves.join("")}L${format(last)}`;
}

export function createContours(seed: string) {
  const random = createRandom(seed);
  const between = (min: number, max: number) => min + random() * (max - min);

  const summit: Point = [
    COVER_WIDTH * between(0.3, 0.7),
    COVER_HEIGHT * between(0.38, 0.62),
  ];
  const waves = [
    { frequency: 2, height: between(0.08, 0.2), phase: between(0, 6.28) },
    { frequency: 3, height: between(0.06, 0.14), phase: between(0, 6.28) },
    { frequency: 5, height: between(0.02, 0.06), phase: between(0, 6.28) },
  ];

  const pointAt = (angle: number, radius: number): Point => {
    const wobble = waves.reduce(
      (sum, { frequency, height, phase }) =>
        sum + height * Math.sin(frequency * angle + phase),
      1,
    );
    return [
      summit[0] + Math.cos(angle) * radius * wobble,
      summit[1] + Math.sin(angle) * radius * wobble * 0.68,
    ];
  };

  const rings = Array.from({ length: RINGS }, (_, ring) => {
    const radius = 560 * ((RINGS - ring) / RINGS) ** 1.15;
    return closedCurve(
      Array.from({ length: POINTS }, (_, i) =>
        pointAt((i / POINTS) * Math.PI * 2, radius),
      ),
    );
  });

  // A walked route that winds in from the edge and up to the summit.
  const startAngle = between(0, 6.28);
  const trail = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    const angle = startAngle + t * 1.2 + Math.sin(t * 9) * 0.22;
    return pointAt(angle, 620 * (1 - t));
  });

  return {
    rings,
    trail: openCurve(trail),
    summit: { x: Math.round(summit[0]), y: Math.round(summit[1]) },
  };
}
