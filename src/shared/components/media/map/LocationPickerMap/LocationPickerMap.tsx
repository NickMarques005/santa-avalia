import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from "react-leaflet";
import type { LatLngExpression, Marker as LeafletMarker } from "leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import styles from "./LocationPickerMap.module.scss";
import type { LocationPickerMapProps } from "./types";

// corrige os ícones padrão do leaflet (quando o bundler não copia assets)
const fixLeafletDefaultIcon = () => {
  if (typeof window === "undefined") return;
  try {
    if (!L.Icon.Default.prototype.options.iconUrl) {
      L.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });
    }
  } catch (err) {
    console.warn("Ajuste de ícone do leaflet falhou: ", err);
  }
};

const DEFAULT_TILE = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const DEFAULT_ATTR =
  '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors';

function ClickToMove({ onMove }: { onMove: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onMove(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

// Recentraliza o mapa sempre que o ponto muda por fora (busca de endereço,
// geolocalização) — mudanças vindas do próprio clique/drag no mapa recaem
// aqui também, mas o flyTo pro mesmo lugar onde o usuário acabou de
// clicar/arrastar não causa nenhum salto perceptível.
function FlyToPoint({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], map.getZoom(), { duration: 0.6 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lat, lng]);
  return null;
}

const LocationPickerMap: React.FC<LocationPickerMapProps> = ({
  lat,
  lng,
  zoom = 15,
  height = "260px",
  className,
  onChange,
}) => {
  useEffect(() => {
    fixLeafletDefaultIcon();
  }, []);

  const center: LatLngExpression = [lat, lng];

  return (
    <div className={`${styles.wrapper} ${className ?? ""}`} style={{ height }}>
      <MapContainer center={center} zoom={zoom} style={{ height: "100%", width: "100%" }}>
        <TileLayer url={DEFAULT_TILE} attribution={DEFAULT_ATTR} />
        <Marker
          position={center}
          draggable
          eventHandlers={{
            dragend: (e) => {
              const marker = e.target as LeafletMarker;
              const pos = marker.getLatLng();
              onChange(pos.lat, pos.lng);
            },
          }}
        />
        <ClickToMove onMove={onChange} />
        <FlyToPoint lat={lat} lng={lng} />
      </MapContainer>
      <span className={styles.hint}>Clique no mapa ou arraste o marcador para ajustar</span>
    </div>
  );
};

export default LocationPickerMap;
