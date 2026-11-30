import type { CSSProperties } from "react";

const BUBBLE_COUNT = 22;
const BUBBLE_SEED = 20261124;

// mulberry32: mesma sequência em todo render (sem hydration/jitter entre visitas)
const createRandom = (seed: number) => {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const random = createRandom(BUBBLE_SEED);
const between = (min: number, max: number) => min + random() * (max - min);

// Microbolhas da metade de baixo: posição, tamanho, ritmo e opacidade em CSS vars
export const BUBBLES: CSSProperties[] = Array.from({ length: BUBBLE_COUNT }, () => {
  const duration = between(14, 26);
  return {
    "--bubble-x": `${between(2, 98).toFixed(2)}%`,
    "--bubble-size": `${between(1.5, 3.5).toFixed(2)}px`,
    "--bubble-dx": `${between(4, 14).toFixed(1)}px`,
    "--bubble-opacity": between(0.15, 0.5).toFixed(2),
    "--bubble-duration": `${duration.toFixed(1)}s`,
    "--bubble-delay": `${(-random() * duration).toFixed(1)}s`,
  } as CSSProperties;
});
