import type { ShaderLayerProps } from "../ShaderCanvas";

export interface NeuroNoiseTuning {
  // Cor dos filamentos
  color: string;
  // Cor dos cruzamentos (o brilho mais forte)
  highlight: string;
  // Multiplica o alpha: 0 some, ~1 bem opaco
  intensity: number;
  // Tamanho das células; menor = mais filamentos no mesmo espaço (a CTA usa 0.7)
  scale: number;
  // Velocidade da animação
  speed: number;
}

export interface NeuroNoiseShaderProps extends Partial<NeuroNoiseTuning>, ShaderLayerProps {}
