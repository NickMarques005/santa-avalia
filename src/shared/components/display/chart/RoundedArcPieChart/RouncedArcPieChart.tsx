// RoundedArcPieChart.tsx
import { useEffect, useRef } from "react";
import { animate, useMotionValue } from "framer-motion";

interface SliceConfig {
  key: string;
  value: number;
  color: string;
}

interface RoundedArcPieChartProps {
  slices: SliceConfig[];
  size?: number;
  innerRadius?: number;
  outerRadius?: number;
  gapDeg?: number;
  centerLabel?: string;
  centerValue?: string | number;
}

function drawSlice(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startRad: number,
  endRad: number,
  color: string,
  gapRad: number,
  progress: number
) {
  const sweep = (endRad - startRad) * progress;
  const s = startRad + gapRad / 2;
  const e = startRad + sweep - gapRad / 2;
  if (e <= s) return;

  const midR = (outerR + innerR) / 2;
  const capR = (outerR - innerR) / 2;

  const capSX = cx + midR * Math.cos(s);
  const capSY = cy + midR * Math.sin(s);
  const capEX = cx + midR * Math.cos(e);
  const capEY = cy + midR * Math.sin(e);

  ctx.save();
  ctx.beginPath();
  // outer arc
  ctx.arc(cx, cy, outerR, s, e, false);
  // rounded end cap
  ctx.arc(capEX, capEY, capR, e, e + Math.PI, false);
  // inner arc (reverse)
  ctx.arc(cx, cy, innerR, e, s, true);
  // rounded start cap
  ctx.arc(capSX, capSY, capR, s + Math.PI, s, false);

  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

const RoundedArcPieChart: React.FC<RoundedArcPieChartProps> = ({
  slices,
  size = 170,
  innerRadius = 50,
  outerRadius = 72,
  gapDeg = 4,
  centerValue,
  centerLabel,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useMotionValue(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cx = size / 2;
    const cy = size / 2;
    const total = slices.reduce((a, s) => a + s.value, 0);
    const gapRad = (gapDeg * Math.PI) / 180;

    let rafId: number;

    const draw = (p: number) => {
      ctx.clearRect(0, 0, size, size);
      let cursor = -Math.PI / 2;
      for (const s of slices) {
        const sweep = (s.value / total) * 2 * Math.PI;
        drawSlice(ctx, cx, cy, innerRadius, outerRadius, cursor, cursor + sweep, s.color, gapRad, easeOutCubic(p));
        cursor += sweep;
      }
    };

    const controls = animate(progress, 1, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (latest) => draw(latest),
    });

    return () => {
      controls.stop();
      cancelAnimationFrame(rafId);
    };
  }, [slices, size, innerRadius, outerRadius, gapDeg]);

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <canvas ref={canvasRef} width={size} height={size} />
      {(centerValue !== undefined || centerLabel) && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          {centerValue !== undefined && (
            <span style={{ fontSize: 28, fontWeight: 700, lineHeight: 1 }}>
              {centerValue}
            </span>
          )}
          {centerLabel && (
            <span style={{ fontSize: 14, fontWeight: 500, marginTop: 2, color: "#888" }}>
              {centerLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default RoundedArcPieChart;