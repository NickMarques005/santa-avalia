import React from "react";
import CustomMapPreview from "@/shared/components/media/map/CustomMapPreview";
import { LuMapPin, LuExternalLink } from "react-icons/lu";
import styles from "./LocationSection.module.scss";
import type { LocationSectionProps } from "./types";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FaMapMarkedAlt } from "react-icons/fa";
import { GrMap } from "react-icons/gr";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard/PageSectionCard";

// Gera o link de busca do Google Maps a partir de coordenadas ou, na falta delas, do endereço em texto
const buildMapsHref = (
  location: LocationSectionProps["location"],
): string | null => {
  if (
    typeof location.latitude === "number" &&
    typeof location.longitude === "number"
  ) {
    return `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;
  }
  if (location.address) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;
  }
  return null;
};

const LocationSection: React.FC<LocationSectionProps> = ({ location }) => {
  if (!location) return null;

  const hasCoords =
    typeof location.latitude === "number" &&
    typeof location.longitude === "number";
  const hasInfo = !!(location.name || location.address);
  const mapsHref = buildMapsHref(location);
  const primaryLabel = location.name
    ? "Local"
    : location.address
      ? "Endereço"
      : "Local";

  return (
    <PageSectionCard
      title="Localização"
      icon={LuMapPin}
      iconSize={20}
      hasDivider={false}
      className={styles.groupWrapper}
    >
      <div
        className={styles.content}
        role="group"
        aria-label="Informações de localização"
      >
        <div className={styles.infoPanel}>
          <div
            className={`${styles.locationCard} ${!hasInfo ? styles["locationCard--empty"] : ""}`}
          >
            <div className={styles.cardIcon}>
              <FaMapMarkedAlt size={20} />
            </div>
            <div className={styles.cardContent}>
              <span className={styles.cardLabel}>{primaryLabel}</span>
              <div className={styles.cardValue}>
                {location.name || location.address || "Não informado"}
              </div>
              {location.name && location.address && (
                <div className={styles.cardSubvalue}>{location.address}</div>
              )}
            </div>
          </div>

          {mapsHref && (
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapsLink}
            >
              Abrir no Google Maps
              <LuExternalLink size={14} />
            </a>
          )}
        </div>

        <div className={styles.mapPreviewWrapper}>
          {hasCoords ? (
            <CustomMapPreview
              lat={location.latitude!}
              lng={location.longitude!}
              zoom={13}
              height="100%"
              className={styles.customMapPreview}
              disableInteraction
            />
          ) : (
            <div className={styles.mapFallback}>
              <EmptyStateFallback
                icon={<GrMap size={24} />}
                title="Mapa indisponível"
                description={
                  location.address
                    ? "A localização exata ainda não foi configurada. Use o endereço informado para chegar ao local."
                    : "Os organizadores ainda não configuraram a localização deste evento."
                }
                className={styles.mapEmptyState}
              />
            </div>
          )}
        </div>
      </div>
    </PageSectionCard>
  );
};

export default LocationSection;
