import type { ShaderLayerProps } from "../ShaderCanvas";

export type WaterMedia = HTMLImageElement | HTMLVideoElement;

export interface WaterTuning {
  // Imagem/vídeo vistos através da água (mesma origem ou com CORS). Sem mídia,
  // o shader vira só o brilho por cima do que estiver embaixo
  media: WaterMedia | null;
  // Como a mídia ocupa o elemento, igual ao object-fit
  fit: "cover" | "contain";
  // Fundo onde a mídia não cobre, #rrggbbaa
  colorBack: string;
  // Cor do brilho da água (#rrggbb ou #rrggbbaa; o alpha atenua o brilho)
  colorHighlight: string;
  // Força do brilho do caustic
  highlights: number;
  // Peso da segunda camada de caustic (0 = uma camada só)
  layering: number;
  // Distorção perto das bordas da mídia: 0 = bordas retas, 1 = distorce até a borda
  edges: number;
  // Ondulação lenta que desloca a mídia e entorta o caustic
  waves: number;
  // Quanto o caustic distorce a mídia (as "lentes" d'água)
  caustic: number;
  // Tamanho das células; maior = células maiores
  size: number;
  // Velocidade da animação
  speed: number;
  // Zoom da mídia e do padrão; menor = mais distante
  scale: number;
}

export interface WaterShaderProps extends Partial<WaterTuning>, ShaderLayerProps {}
