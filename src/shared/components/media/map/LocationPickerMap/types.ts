export interface LocationPickerMapProps {
  lat: number;
  lng: number;
  zoom?: number;
  height?: string;
  className?: string;
  onChange: (lat: number, lng: number) => void;
}
