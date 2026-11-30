import { useMemo } from "react";
import ShaderCanvas from "../ShaderCanvas";
import { NEURO_NOISE_DEFAULTS } from "./constants";
import { NEURO_NOISE_PROGRAM } from "./neuroNoiseProgram";
import type { NeuroNoiseShaderProps } from "./types";

// Filamentos de luz animados ("neuro noise" do Paper Shaders) sobre fundo transparente
const NeuroNoiseShader = ({
  color = NEURO_NOISE_DEFAULTS.color,
  highlight = NEURO_NOISE_DEFAULTS.highlight,
  intensity = NEURO_NOISE_DEFAULTS.intensity,
  scale = NEURO_NOISE_DEFAULTS.scale,
  speed = NEURO_NOISE_DEFAULTS.speed,
  className,
  style,
}: NeuroNoiseShaderProps) => {
  const tuning = useMemo(
    () => ({ color, highlight, intensity, scale, speed }),
    [color, highlight, intensity, scale, speed],
  );
  return <ShaderCanvas program={NEURO_NOISE_PROGRAM} tuning={tuning} className={className} style={style} />;
};

export default NeuroNoiseShader;
