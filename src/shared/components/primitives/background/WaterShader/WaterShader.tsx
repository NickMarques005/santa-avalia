import { useMemo } from "react";
import ShaderCanvas from "../ShaderCanvas";
import { WATER_DEFAULTS } from "./constants";
import { WATER_PROGRAM } from "./waterProgram";
import type { WaterShaderProps } from "./types";

// "water" do Paper Shaders: a mídia vista através de uma superfície d'água
// (ondas + lentes de caustic + brilho). Desenha a mídia por conta própria,
// então deve ficar por cima dela (que segue como fallback sem WebGL2). Sem
// `media`, é só o brilho transparente por cima do conteúdo
const WaterShader = ({
  media = WATER_DEFAULTS.media,
  fit = WATER_DEFAULTS.fit,
  colorBack = WATER_DEFAULTS.colorBack,
  colorHighlight = WATER_DEFAULTS.colorHighlight,
  highlights = WATER_DEFAULTS.highlights,
  layering = WATER_DEFAULTS.layering,
  edges = WATER_DEFAULTS.edges,
  waves = WATER_DEFAULTS.waves,
  caustic = WATER_DEFAULTS.caustic,
  size = WATER_DEFAULTS.size,
  speed = WATER_DEFAULTS.speed,
  scale = WATER_DEFAULTS.scale,
  className,
  style,
}: WaterShaderProps) => {
  const tuning = useMemo(
    () => ({ media, fit, colorBack, colorHighlight, highlights, layering, edges, waves, caustic, size, speed, scale }),
    [media, fit, colorBack, colorHighlight, highlights, layering, edges, waves, caustic, size, speed, scale],
  );
  return <ShaderCanvas program={WATER_PROGRAM} tuning={tuning} className={className} style={style} />;
};

export default WaterShader;
