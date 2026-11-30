import { useId, useMemo } from "react";
import styles from "./WavyLines.module.scss";
import { WavyLinesProps } from "./types";
import { buildWavePath } from "./buildWavePath";

// Textura decorativa de linhas diagonais onduladas. Um ladrilho SVG em px
// (userSpaceOnUse), sem viewBox: redimensionar só mostra mais ou menos
// ladrilhos, nunca estica a onda
const WavyLines = ({
  className,
  color,
  opacity = 0.24,
  spacing = 9,
  amplitude = 18,
  wavelength = 260,
  angle = -40,
}: WavyLinesProps) => {
  // O id do React tem caracteres (":" ou "«»") que quebram o url(#…)
  const patternId = `wavy-${useId().replace(/[^\w-]/g, "")}`;
  const { d, tileHeight } = useMemo(
    () => buildWavePath(spacing, amplitude, wavelength),
    [spacing, amplitude, wavelength],
  );

  return (
    <svg className={`${styles.root} ${className ?? ""}`} style={color ? { color } : undefined} aria-hidden focusable="false">
      <defs>
        <pattern
          id={patternId}
          width={wavelength}
          height={tileHeight}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${angle})`}
        >
          <path d={d} fill="none" stroke="currentColor" strokeWidth={1} strokeOpacity={opacity} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
};

export default WavyLines;
