export interface CustomMapPreviewProps {
  lat: number;
  lng: number;
  zoom?: number;
  height?: string;
  className?: string;
  markerColor?: string;
  mode?: "leaflet" | "iframe";
  tileUrl?: string;
  tileAttribution?: string;
  disableInteraction?: boolean;
  errorThreshold?: number;
  resetErrorAfterMs?: number;
  showFallbackNotice?: boolean;
}