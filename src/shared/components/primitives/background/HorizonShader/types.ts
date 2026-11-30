import type { ShaderLayerProps } from "../ShaderCanvas";

export interface HorizonTuning {
  // Filete luminoso no centro da transição (o mais claro)
  core: string;
  // Halo difuso em volta do filete
  glow: string;
  // Manchas acima do horizonte (alternam com `glow` ao longo da largura)
  warm: string;
  // Manchas abaixo do horizonte
  deep: string;
  // Multiplica o alpha: 0 some, ~1 bem visível
  intensity: number;
  // Velocidade da deformação
  speed: number;
}

export interface HorizonShaderProps extends Partial<HorizonTuning>, ShaderLayerProps {}
