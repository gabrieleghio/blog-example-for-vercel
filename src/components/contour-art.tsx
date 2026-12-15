import type { Topic } from "@/content/types";
import {
  COVER_HEIGHT,
  COVER_WIDTH,
  coverPalettes,
  createContours,
} from "@/lib/contours";

const ROUTE_COLOR = "#c2185f";

/** Decorative cover. Also rendered by next/og, so it uses inline values only. */
export function ContourArt({
  seed,
  topic,
  width = "100%",
  height = "100%",
}: {
  seed: string;
  topic: Topic;
  width?: number | string;
  height?: number | string;
}) {
  const { rings, trail, summit } = createContours(seed);
  const palette = coverPalettes[topic];

  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={`0 0 ${COVER_WIDTH} ${COVER_HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block", background: palette.ground }}
    >
      {rings.map((ring) => (
        <path
          key={ring}
          d={ring}
          fill={palette.tint}
          fillOpacity={0.12}
          stroke={palette.line}
          strokeOpacity={0.55}
          strokeWidth={1.5}
        />
      ))}
      <path
        d={trail}
        fill="none"
        stroke={ROUTE_COLOR}
        strokeWidth={4}
        strokeDasharray="12 8"
        strokeLinejoin="round"
      />
      <path
        d={`M${summit.x} ${summit.y - 15}l14 24h-28Z`}
        fill="#ffffff"
        stroke={ROUTE_COLOR}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    </svg>
  );
}
