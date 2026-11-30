import type { WaterTuning } from "./types";

// Base no preset "Default" do water do Paper Shaders, com o fundo transparente
// e o brilho atenuado: o foco é a distorção da água, não a cor
export const WATER_DEFAULTS: WaterTuning = {
  media: null,
  fit: "cover",
  colorBack: "#8f8f8f00",
  colorHighlight: "#ffffff46",
  highlights: 0.07,
  layering: 0.8,
  edges: 0.8,
  waves: 0.8,
  caustic: 0.1,
  size: 1,
  speed: 1,
  scale: 0.8,
};
