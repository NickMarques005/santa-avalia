import React from "react";
import FormGroup from "@/shared/components/form/FormGroup";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./LocationSection.module.scss";
import type { LocationSectionProps } from "./types";
import CustomMapPreview from "@/shared/components/map/CustomMapPreview";

const LocationSection: React.FC<LocationSectionProps> = ({ location }) => {
  if (!location) return null;

  const hasCoords =
    typeof location.latitude === "number" && typeof location.longitude === "number";

  return (
    <FormGroup
      title="Localização"
      groupIcon="MdOutlineLocationOn"
      groupIconSize={20}
      hasDivider={true}
      className={styles.groupWrapper}
    >
      <div className={styles.content} role="group" aria-label="Informações de localização">
        <div className={styles.locationGrid}>
          {location.name && (
            <div className={styles.locationCard}>
              <div className={styles.cardIcon}>
                <BaseIcon name="MdMeetingRoom" size={18} color="white" />
              </div>

              <div className={styles.cardContent}>
                <label className={styles.cardLabel}>Local</label>
                <div className={styles.cardValue}>{location.name}</div>
              </div>
            </div>
          )}

          {location.address && (
            <div className={styles.locationCard}>
              <div className={styles.cardIcon}>
                <BaseIcon name="MdLocationOn" size={18} color="white" />
              </div>

              <div className={styles.cardContent}>
                <label className={styles.cardLabel}>Endereço</label>
                <div className={styles.cardValue}>{location.address}</div>
              </div>
            </div>
          )}

          {!location.name && !location.address && (
            <div className={styles.locationCard}>
              <div className={styles.cardIcon}>
                <BaseIcon name="MdLocationOn" size={18} color="white" />
              </div>
              <div className={styles.cardContent}>
                <label className={styles.cardLabel}>Local</label>
                <div className={styles.cardValue}>Não informado</div>
              </div>
            </div>
          )}
        </div>

        <div className={styles.mapPreviewWrapper} aria-hidden={false}>
          {hasCoords ? (
            <CustomMapPreview
              lat={location.latitude!}
              lng={location.longitude!}
              zoom={13}
              height="100%"
              className={styles.customMapPreview}
              disableInteraction={true}
            />
          ) : (
            <div className={styles.mapFallback}>
              <div className={styles.fallbackInner}>
                <div className={styles.fallbackIcon}>
                  <BaseIcon name="MdOutlineLocationOn" size={32} color="#c31432" />
                </div>
                <div className={styles.fallbackTitle}>Coordenadas não configuradas</div>
                <div className={styles.fallbackText}>
                  Não há latitude/longitude definidas para este evento. Você pode inserir as coordenadas manualmente no editor do evento para habilitar o mapa de preview.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </FormGroup>
  );
};

export default LocationSection;