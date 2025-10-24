import React from "react";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { FaMapLocationDot } from "react-icons/fa6";
import styles from "./EditLocationSection.module.scss";
import CustomMapPreview from "@/shared/components/map/CustomMapPreview";
import { EditLocationSectionProps } from "./types";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import FormSection from "@/shared/components/form/FormSection";
import clsx from "clsx";

const EditLocationSection: React.FC<EditLocationSectionProps> = ({ location }) => {
  if (!location) return null;

  const hasCoords =
    typeof location.latitude === "number" && typeof location.longitude === "number";

  return (
    <FormSection
      title="Localização"
      groupIcon="MdOutlineLocationOn"
      groupIconSize={20}
      hasDivider={false}
      className={styles.wrapper}
    >
      <div className={styles.container}>
        <div className={styles.infoColumn}>
          {location.name && (
            <div className={styles.infoCard}>
              <div className={styles.cardIconBox}>
                <BaseIcon name="MdMeetingRoom" size={24} color="white" />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>Local</span>
                <span className={styles.cardValue}>{location.name}</span>
              </div>
            </div>
          )}

          {location.address && (
            <div className={styles.infoCard}>
              <div className={styles.cardIconBox}>
                <BaseIcon name="MdLocationOn" size={24} color="white" />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>Endereço</span>
                <span className={styles.cardValue}>{location.address}</span>
              </div>
            </div>
          )}

          {!location.name && !location.address && (
            <div className={clsx(styles.infoCard, styles.emptyCard)}>
              <div className={styles.cardIconBox}>
                <BaseIcon name="MdNotListedLocation" size={24} color="white" />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>Local</span>
                <span className={styles.cardValue}>Não informado</span>
              </div>
            </div>
          )}
        </div>

        <div className={styles.mapColumn}>
          {hasCoords ? (
            <div className={styles.mapContainer}>
              <CustomMapPreview
                lat={location.latitude!}
                lng={location.longitude!}
                zoom={13}
                height="100%"
                className={styles.mapPreview}
                disableInteraction={true}
              />
            </div>
          ) : (
            <div className={styles.mapPlaceholder}>
              <EmptyStateFallback
                title="Coordenadas não definidas"
                description="Configure latitude e longitude para visualizar o mapa."
                icon={<FaMapLocationDot aria-hidden="true" />}
                size="medium"
                showCircularBackground={true}
                centered={true}
                className={styles.mapPlaceholderFallback}
                role="status"
                aria-live="polite"
              />
            </div>
          )}
        </div>
      </div>
    </FormSection>
  );
};

export default EditLocationSection;
