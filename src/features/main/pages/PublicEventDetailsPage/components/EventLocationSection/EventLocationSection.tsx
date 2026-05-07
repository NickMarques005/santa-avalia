import React from "react";
import styles from "./EventLocationSection.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import CustomMapPreview from "@/shared/components/media/map/CustomMapPreview";
import sectionStyles from "../../../../styles/section-header.module.scss";
import type { EventLocation } from "@/shared/types/features/event/event.structure.types";
import { TRANSPORT_MODES } from "@/features/main/constants/event-location.constants";
import { buildMapsUrl } from "@/features/main/helpers/map-url";
import { LuBuilding2, LuMapPinOff, LuNavigation } from "react-icons/lu";

interface EventLocationSectionProps {
  location: EventLocation;
}

const EventLocationSection: React.FC<EventLocationSectionProps> = ({
  location
}) => {
  if (!location) return null;
  const hasCoords = typeof location.latitude === "number" && typeof location.longitude === "number";
  return <MidSection title="Localização" className={sectionStyles.customSection} headerClassName={sectionStyles.customHeader}>
      <div className={styles.body}>
        <div className={styles.infoContainer}>
          {(location.name || location.address) && <div className={styles.locationInfoColumn}>
              {location.name && <div className={styles.infoCard}>
                  <div className={styles.infoCardIconWrap}>
                    <LuBuilding2 size={17} color="white" />
                  </div>
                  <div className={styles.infoCardContent}>
                    <span className={styles.infoCardLabel}>Local</span>
                    <span className={styles.infoCardValue}>{location.name}</span>
                  </div>
                </div>}
              {location.address && <div className={styles.infoCard}>
                  <div className={styles.infoCardIconWrap}>
                    <LuNavigation size={17} color="white" />
                  </div>
                  <div className={styles.infoCardContent}>
                    <span className={styles.infoCardLabel}>Endereço</span>
                    <span className={styles.infoCardValue}>{location.address}</span>
                  </div>
                </div>}
            </div>}

          {hasCoords && <div className={styles.directionsColumn}>
              <span className={styles.directionsLabel}>Como chegar</span>
              <div className={styles.directionsList}>
                {TRANSPORT_MODES.map(mode => <a key={mode.directionFlag} href={buildMapsUrl(location.latitude!, location.longitude!, mode.directionFlag)} target="_blank" rel="noopener noreferrer" className={styles.directionItem} aria-label={`Ver rota de ${mode.label} no Google Maps`}>
                    <div className={styles.directionIcon}>
                      {mode.icon && <mode.icon size={26} color="#c31432" />}
                    </div>
                    <span className={styles.directionLabel}>{mode.label}</span>
                  </a>)}
              </div>
            </div>}
        </div>

        <div className={styles.mapWrap}>
          {hasCoords ? <CustomMapPreview lat={location.latitude!} lng={location.longitude!} zoom={14} height="100%" className={styles.map} disableInteraction /> : <div className={styles.mapFallback}>
              <div className={styles.mapFallbackIcon}>
                <LuMapPinOff size={28} color="#6a6a70" />
              </div>
              <div className={styles.mapFallbackTitleContainer}>
                <p className={styles.mapFallbackTitle}>Mapa indisponível</p>
                <p className={styles.mapFallbackText}>
                  Coordenadas não configuradas para este evento.
                </p>
              </div>

            </div>}
        </div>
      </div>
    </MidSection>;
};
export default EventLocationSection;