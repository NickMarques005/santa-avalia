export interface CustomMapPreviewProps {
  lat: number;
  lng: number;
  zoom?: number;
  height?: string;
  className?: string;
  /** cor do pin (qualquer cor CSS). Padrão: vermelho. */
  markerColor?: string;
  mode?: "leaflet" | "iframe";
  tileUrl?: string;
  tileAttribution?: string;
  /** trava arrastar/zoom/controles — o mapa vira só uma imagem estática. */
  disableInteraction?: boolean;
  errorThreshold?: number;
  resetErrorAfterMs?: number;
  showFallbackNotice?: boolean;
}
