export interface WaterTuning {
  // Multiplica o tempo do shader
  speed: number;
  // Densidade do padrão (maior = células menores)
  scale: number;
  // Multiplica o alpha final
  intensity: number;
  // Cor dos filamentos (hex)
  color: string;
}

// Overrides do playground; sem eles valem os padrões do CSS/renderer
export interface WaterLayout {
  // Sangria acima do topo da CTA (px)
  bleedTop?: number;
  // Largura do fade de cada lateral (px)
  fadeX?: number;
  // Teto da largura da superfície (px)
  maxWidth?: number;
  // Contorno tracejado do canvas
  outline?: boolean;
}

export interface CtaWaterSurfaceProps {
  tuning?: Partial<WaterTuning>;
  layout?: WaterLayout;
  // Congela o shader neste tempo (segundos), para screenshots
  frozenTime?: number;
}

export interface WaterCanvasProps {
  tuning: WaterTuning;
  frozenTime?: number;
  fadeX?: number;
  onReady: () => void;
  onFail: () => void;
}
