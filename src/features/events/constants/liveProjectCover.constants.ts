import type { NeuroNoiseTuning } from "@/shared/components/primitives/background/NeuroNoiseShader";

// Luz d'água sobre o fallback azul do projeto no live (card da lista e avatar do detalhe): mesmo tom do LiveEventCompactCard.
export const LIVE_PROJECT_COVER_CAUSTICS: Partial<NeuroNoiseTuning> = {
  color: "#8fd8ff",
  highlight: "#f2fbff",
  scale: 0.25,
  intensity: 0.35,
};
