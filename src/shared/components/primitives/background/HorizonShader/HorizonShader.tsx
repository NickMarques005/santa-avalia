import { useMemo } from "react";
import ShaderCanvas from "../ShaderCanvas";
import { HORIZON_DEFAULTS } from "./constants";
import { HORIZON_PROGRAM } from "./horizonProgram";
import type { HorizonShaderProps } from "./types";

// Borda líquida e luminosa (horizonte) que atravessa a largura do pai, no meio da altura dele
const HorizonShader = ({
  core = HORIZON_DEFAULTS.core,
  glow = HORIZON_DEFAULTS.glow,
  warm = HORIZON_DEFAULTS.warm,
  deep = HORIZON_DEFAULTS.deep,
  intensity = HORIZON_DEFAULTS.intensity,
  speed = HORIZON_DEFAULTS.speed,
  className,
  style,
}: HorizonShaderProps) => {
  const tuning = useMemo(
    () => ({ core, glow, warm, deep, intensity, speed }),
    [core, glow, warm, deep, intensity, speed],
  );
  return <ShaderCanvas program={HORIZON_PROGRAM} tuning={tuning} className={className} style={style} />;
};

export default HorizonShader;
