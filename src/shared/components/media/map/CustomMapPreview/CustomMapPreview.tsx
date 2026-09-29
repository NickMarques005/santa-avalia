import React, { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import L from "leaflet";
import { MdMyLocation } from "react-icons/md";
import "leaflet/dist/leaflet.css";
import styles from "./CustomMapPreview.module.scss";
import { createMarkerIcon, DEFAULT_MARKER_COLOR } from "./markerIcon";
import type { CustomMapPreviewProps } from "./types";

const DEFAULT_TILE = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const DEFAULT_ATTR =
  '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors';

const DEFAULT_ERROR_THRESHOLD = 6;
const DEFAULT_RESET_MS = 30_000; // reseta contador após 30s

// o center do MapContainer só vale na montagem — quando lat/lng mudam por
// fora (usuário escolhe outro local na edição), o mapa precisa acompanhar.
// Mantém o zoom atual pra não desfazer o que o usuário ajustou.
function FollowPoint({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], map.getZoom(), { duration: 0.6 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lat, lng]);
  return null;
}

// o container costuma ser height="100%" dentro de layouts flex/grid que
// mudam de tamanho depois da montagem — sem isso o Leaflet fica com tiles
// cortados/faltando.
function ResizeSync() {
  const map = useMap();
  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);
  return null;
}

// scroll-wheel zoom só depois de clicar no mapa: evita "sequestrar" o scroll
// da página quando o mouse só passa por cima do mapa.
function ScrollWheelOnClick() {
  const map = useMap();
  useMapEvents({
    click: () => map.scrollWheelZoom.enable(),
    mouseout: () => map.scrollWheelZoom.disable(),
  });
  return null;
}

function RecenterButton({ lat, lng, zoom }: { lat: number; lng: number; zoom: number }) {
  const map = useMap();
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (ref.current) L.DomEvent.disableClickPropagation(ref.current);
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      className={styles.recenter}
      onClick={() => map.flyTo([lat, lng], zoom, { duration: 0.6 })}
      aria-label="Centralizar no local"
      title="Centralizar no local"
    >
      <MdMyLocation size={18} />
    </button>
  );
}

const CustomMapPreview: React.FC<CustomMapPreviewProps> = ({
  lat,
  lng,
  zoom = 13,
  height = "220px",
  className,
  markerColor = DEFAULT_MARKER_COLOR,
  mode = "leaflet",
  tileUrl = DEFAULT_TILE,
  tileAttribution = DEFAULT_ATTR,
  disableInteraction = false,
  errorThreshold = DEFAULT_ERROR_THRESHOLD,
  resetErrorAfterMs = DEFAULT_RESET_MS,
  showFallbackNotice = true,
}) => {
  const center: LatLngExpression = useMemo(() => [lat, lng] as LatLngExpression, [lat, lng]);
  const markerIcon = useMemo(() => createMarkerIcon(markerColor), [markerColor]);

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
        minZoom={3}
        maxZoom={19}
        style={{ height: "100%", width: "100%" }}
        // um dedo arrastando o mapa trava o scroll da página no mobile;
        // pinch com dois dedos (touchZoom) continua movendo/dando zoom.
        dragging={!disableInteraction && !L.Browser.mobile}
        touchZoom={!disableInteraction}
        doubleClickZoom={!disableInteraction}
        scrollWheelZoom={false}
        boxZoom={!disableInteraction}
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
        <Marker position={center} icon={markerIcon} interactive={false} keyboard={false} />
        <FollowPoint lat={lat} lng={lng} />
        <ResizeSync />
        {!disableInteraction && (
          <>
            <ScrollWheelOnClick />
            <RecenterButton lat={lat} lng={lng} zoom={zoom} />
          </>
        )}
      </MapContainer>
    </div>
  );
};

export default CustomMapPreview;
