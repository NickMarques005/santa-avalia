// CustomMapPreview.tsx
import React, { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { MapContainer, TileLayer, Marker, CircleMarker } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import styles from "./CustomMapPreview.module.scss";
import type { CustomMapPreviewProps } from "./types";

// corrige os ícones padrão do leaflet (quando o bundler não copia assets)
const fixLeafletDefaultIcon = () => {
  if (typeof window === "undefined") return; // SSR safety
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

const DEFAULT_ERROR_THRESHOLD = 6;
const DEFAULT_RESET_MS = 30_000; // reseta contador após 30s

const CustomMapPreview: React.FC<CustomMapPreviewProps> = ({
  lat,
  lng,
  zoom = 13,
  height = "220px",
  className,
  markerColor,
  mode = "leaflet",
  tileUrl = DEFAULT_TILE,
  tileAttribution = DEFAULT_ATTR,
  disableInteraction = true,
  errorThreshold = DEFAULT_ERROR_THRESHOLD,
  resetErrorAfterMs = DEFAULT_RESET_MS,
  showFallbackNotice = true,
}) => {
  // aplica ícone apenas no cliente e quando modo leaflet
  useEffect(() => {
    if (mode === "leaflet") fixLeafletDefaultIcon();
  }, [mode]);

  const center: LatLngExpression = useMemo(() => [lat, lng] as LatLngExpression, [lat, lng]);

  // fallback control
  const [tileErrorCount, setTileErrorCount] = useState(0);
  const [useFallback, setUseFallback] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  // limpa timer on unmount
  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
    };
  }, []);

  const scheduleReset = useCallback(() => {
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => {
      setTileErrorCount(0);
      resetTimerRef.current = null;
    }, resetErrorAfterMs);
  }, [resetErrorAfterMs]);

  const onTileError = useCallback(() => {
    setTileErrorCount((prev) => {
      const next = prev + 1;
      if (next === 1) scheduleReset(); // inicia/reset timer na 1ª falha
      if (next >= errorThreshold) {
        setUseFallback(true);
      }
      return next;
    });
  }, [errorThreshold, scheduleReset]);

  // google iframe url
  const googleEmbedUrl = useMemo(() => {
    const q = `${lat},${lng}`;
    return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=${encodeURIComponent(
      String(zoom)
    )}&output=embed`;
  }, [lat, lng, zoom]);

  // se for forçar modo iframe externamente
  if (mode === "iframe" || useFallback) {
    return (
      <div
        className={`${styles.wrapper} ${className ?? ""}`}
        style={{ height }}
        aria-live="polite"
      >
        {showFallbackNotice && useFallback && (
          <div className={styles.notice} role="status" aria-atomic="true">
            Falha no carregamento dos tiles — exibindo mapa de visualização.
          </div>
        )}

        <iframe
          title="map-preview"
          className={styles.mapFrame}
          src={googleEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          aria-hidden={false}
          style={{ height }}
        />
      </div>
    );
  }

  // modo leaflet com TileLayer + event handler de erro
  return (
    <div className={`${styles.wrapper} ${className ?? ""}`} style={{ height }}>
      {showFallbackNotice && tileErrorCount > 0 && (
        <div className={styles.noticeSmall} role="status" aria-atomic="true">
          Problemas ao carregar tiles ({tileErrorCount}). Tentando continuar...
        </div>
      )}

      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
        dragging={!disableInteraction}
        doubleClickZoom={!disableInteraction}
        scrollWheelZoom={!disableInteraction}
        attributionControl={!disableInteraction}
        zoomControl={!disableInteraction}
        keyboard={!disableInteraction}
      >
        <TileLayer
          url={tileUrl}
          attribution={tileAttribution}
          eventHandlers={{
            tileerror: () => onTileError(),
          }}
        />
        <Marker position={center} />
        {markerColor && (
          <CircleMarker
            center={center}
            radius={8}
            pathOptions={{ color: markerColor, fillColor: markerColor, fillOpacity: 0.9 }}
            interactive={false}
          />
        )}
      </MapContainer>
    </div>
  );
};

export default CustomMapPreview;