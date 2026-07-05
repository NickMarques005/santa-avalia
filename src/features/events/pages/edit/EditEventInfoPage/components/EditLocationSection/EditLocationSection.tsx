import React from "react";
import styles from "./EditLocationSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import CustomMapPreview from "@/shared/components/media/map/CustomMapPreview";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import { EventLocation } from "@/shared/types/features/event/event.structure.types";
import { FaMapLocationDot } from "react-icons/fa6";
import {
  MdOutlineLocationOn,
  MdLocationOn,
  MdMeetingRoom,
} from "react-icons/md";
import { MdMyLocation } from "react-icons/md";
import clsx from "clsx";
import images from "@/shared/utils/ui/images/images";

interface EditLocationSectionProps {
  location?: EventLocation | null;
}

const EditLocationSection: React.FC<EditLocationSectionProps> = ({
  location,
}) => {

  const MAP_ILLUSTRATION_BG = images.generic_images.illustration.background_map_illustration;

  if (!location) {
    return (
      <div className={styles.sectionWrapper}>
        <ContentSection
          title="Localização"
          groupIcon={MdOutlineLocationOn}
          groupIconSize={20}
          hasDivider={false}
        >
          <EmptyStateFallback
            title="Localização não configurada"
            description="Adicione o local do evento para exibir no mapa."
            icon={<FaMapLocationDot size={42} aria-hidden="true" />}
            size="medium"
            showCircularBackground
            centered
            iconImgBackground={MAP_ILLUSTRATION_BG}
          />
        </ContentSection>
      </div>
    );
  }

  const hasCoords =
    typeof location.latitude === "number" &&
    typeof location.longitude === "number";

  const infoCards = [
    location.name && {
      icon: MdMeetingRoom,
      label: "Local",
      value: location.name,
    },
    location.address && {
      icon: MdLocationOn,
      label: "Endereço",
      value: location.address,
    },
    {
      icon: MdMyLocation,
      label: "Coordenadas",
      value: hasCoords
        ? `${location.latitude}, ${location.longitude}`
        : "Não definidas",
      empty: !hasCoords,
    },
  ].filter(Boolean) as {
    icon: React.ElementType;
    label: string;
    value: string;
    empty?: boolean;
  }[];

  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Localização"
        groupIcon={MdOutlineLocationOn}
        groupIconSize={20}
        hasDivider={false}
      >
        <div className={styles.container}>
          <div className={styles.infoColumn}>
            {infoCards.map(({ icon: Icon, label, value, empty }) => (
              <div
                key={label}
                className={clsx(styles.infoCard, empty && styles.emptyCard)}
              >
                <div
                  className={clsx(
                    styles.cardIconBox,
                    empty && styles.emptyIcon,
                  )}
                >
                  <Icon size={20} color="currentColor" />
                </div>
                <div className={styles.cardContent}>
                  <span className={styles.cardLabel}>{label}</span>
                  <span
                    className={clsx(
                      styles.cardValue,
                      empty && styles.emptyValue,
                    )}
                  >
                    {value}
                  </span>
                </div>
              </div>
            ))}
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
                  disableInteraction
                />
              </div>
            ) : (
              <div className={styles.mapPlaceholder}>
                <EmptyStateFallback
                  title="Coordenadas não definidas"
                  description="Configure latitude e longitude para visualizar o mapa do evento."
                  icon={<FaMapLocationDot size={42} aria-hidden="true" />}
                  iconImgBackground={MAP_ILLUSTRATION_BG}
                  size="medium"
                  showCircularBackground
                  centered
                  cta={
                    <Button variant="filled" scheme="neutral" size="sm">
                      Definir coordenadas
                    </Button>
                  }
                />
              </div>
            )}
          </div>
        </div>
      </ContentSection>
    </div>
  );
};

export default EditLocationSection;
