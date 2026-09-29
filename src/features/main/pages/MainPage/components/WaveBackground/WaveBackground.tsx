import { motion } from "framer-motion";
import Wave from "react-wavify";
import { WaveBackgroundProps } from "./types";
import { useWaveOptions } from "./hooks/useWaveOptions";
import styles from "./WaveBackground.module.scss";

const MotionSection = motion.section;

const WaveBackground = ({ topOffset }: WaveBackgroundProps) => {
  const { wave1, wave2, wave3 } = useWaveOptions();

  return (
    <MotionSection
      className={styles.waveBackground}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.5 }}
      transition={{ duration: 2.5, ease: "easeOut" }}
      aria-hidden
    >
      {/* ── Definições SVG globais (gradientes + filtros) ────────────────────
          Colocadas num SVG 0x0 invisível para serem reutilizadas em todos os
          <Wave> via url(#id). Isso evita redefinir defs dentro de cada onda. */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          {/* Gradiente metálico Onda 1 — vermelho claro com highlight */}
          <linearGradient id="metalRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d46096" stopOpacity="0.9" />
            <stop offset="18%" stopColor="#f090b8" stopOpacity="0.7" />{" "}
            {/* highlight */}
            <stop offset="38%" stopColor="#b84062" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#7a1a25" stopOpacity="0.55" />
          </linearGradient>

          {/* Gradiente metálico Onda 2 — azul/índigo com reflexo */}
          <linearGradient id="metalBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#983f6c" stopOpacity="0.85" />
            <stop offset="15%" stopColor="#9f3b77" stopOpacity="0.65" />{" "}
            {/* highlight */}
            <stop offset="40%" stopColor="#984365" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#9b477f" stopOpacity="0.4" />
          </linearGradient>

          {/* Gradiente metálico Onda 3 — vermelho escuro/roxo com veia metálica */}
          <linearGradient id="metalDarkRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#622935" stopOpacity="1" />
            <stop offset="12%" stopColor="#91294b" stopOpacity="0.85" />{" "}
            {/* highlight */}
            <stop offset="35%" stopColor="#902035" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#60103f" stopOpacity="0.7" />
          </linearGradient>

          {/* Filtro de glow para as bordas das ondas */}
          <filter id="waveGlow1" x="-5%" y="-200%" width="110%" height="500%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="waveGlow2" x="-5%" y="-200%" width="110%" height="500%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="waveGlow3" x="-5%" y="-200%" width="110%" height="500%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* ── Onda 1 — Vermelha clara / metálica ──────────────────────────── */}
      <div
        className={styles.waveLayer}
        style={{ top: topOffset, opacity: 0.55 }}
      >
        {/* Fill metálico */}
        <Wave
          className={styles.waveCanvas}
          fill="url(#metalRed)"
          options={wave1}
          style={{ position: "absolute", inset: 0 }}
        />
        {/* Stroke de borda com glow — mesmo shape, fill none */}
        <Wave
          className={`${styles.waveCanvas} ${styles.waveEdge}`}
          fill="none"
          options={wave1}
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <style>{`
              .wave-edge-1 path {
                stroke: #f4a0a8;
                stroke-width: 1.5;
                filter: url(#waveGlow1);
              }
            `}</style>
          </defs>
        </Wave>
      </div>

      {/* ── Onda 2 — Azul / metálica ─────────────────────────────────────── */}
      <div
        className={styles.waveLayer}
        style={{ top: topOffset, opacity: 0.65 }}
      >
        <Wave
          className={styles.waveCanvas}
          fill="url(#metalBlue)"
          options={wave2}
          style={{ position: "absolute", inset: 0 }}
        />
        <Wave
          className={`${styles.waveCanvas} ${styles.waveEdge}`}
          fill="none"
          options={wave2}
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <style>{`
              .wave-edge-2 path {
                stroke: #b0c8ff;
                stroke-width: 1.2;
                filter: url(#waveGlow2);
              }
            `}</style>
          </defs>
        </Wave>
      </div>

      {/* ── Onda 3 — Vermelha escura / metálica ─────────────────────────── */}
      <div
        className={styles.waveLayer}
        style={{ top: topOffset, opacity: 0.88 }}
      >
        <Wave
          className={styles.waveCanvas}
          fill="url(#metalDarkRed)"
          options={wave3}
          style={{ position: "absolute", inset: 0 }}
        />
        <Wave
          className={`${styles.waveCanvas} ${styles.waveEdge}`}
          fill="none"
          options={wave3}
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <style>{`
              .wave-edge-3 path {
                stroke: #f07888;
                stroke-width: 2;
                filter: url(#waveGlow3);
              }
            `}</style>
          </defs>
        </Wave>
      </div>
    </MotionSection>
  );
};

export default WaveBackground;
