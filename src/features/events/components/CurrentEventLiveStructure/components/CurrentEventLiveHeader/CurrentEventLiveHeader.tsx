import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./CurrentEventLiveHeader.module.scss";
import images from "@/shared/utils/ui/images/images";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { FaFolderOpen, FaUsers } from "react-icons/fa6";
import { TbChevronLeft } from "react-icons/tb";
import { MdNotifications, MdSettings } from "react-icons/md";

interface CurrentEventLiveHeaderProps {
  event: AcademicEvent | null;
  isLoading: boolean;
}

const CurrentEventLiveHeader: React.FC<CurrentEventLiveHeaderProps> = ({
  event,
  isLoading,
}) => {
  const { isTabletSmallDown } = useResponsive();
  const { hardNavigateToEventsRoot } = useEventNavigation();
  const eventImage = event?.image?.url;
  const eventName = event?.name ?? "Evento ao Vivo";
  const eventDescription = event?.shortDescription ?? event?.description;
  const goBack = () => {
    hardNavigateToEventsRoot();
  };
  return (
    <header className={styles.header}>
      <div className={styles.gradientDecor} />

      <div className={styles.content}>
        <div className={styles.inner}>
          {/* Left: Event Info */}
          <div className={styles.infoSection}>
            <div className={styles.imageContainer}>
              {isLoading ? (
                <div className={styles.imageSkeleton} />
              ) : eventImage ? (
                <img
                  src={eventImage}
                  alt={eventName}
                  className={styles.eventImage}
                />
              ) : (
                <div className={styles.imagePlaceholder}>
                  <img
                    src={images.event_images.logo.santaavalia_event_vector_icon}
                    alt="Event"
                    className={styles.placeholderIcon}
                  />
                </div>
              )}

              {/* Live indicator */}
              {!isLoading && (
                <div className={styles.liveIndicator}>
                  <span className={styles.liveDot} />
                  <span className={styles.liveText}>AO VIVO</span>
                </div>
              )}
            </div>

            <div className={styles.details}>
              {isLoading ? (
                <>
                  <div className={styles.titleSkeleton} />
                  <div className={styles.descriptionSkeleton} />
                </>
              ) : (
                <>
                  <h1 className={styles.title}>{eventName}</h1>
                  {eventDescription && (
                    <p className={styles.description}>{eventDescription}</p>
                  )}

                  {/* Quick stats */}
                  <div className={styles.statsRow}>
                    <div className={styles.statItem}>
                      <FaUsers size={16} color="rgba(255,255,255,0.8)" />
                      <span className={styles.statText}>12 participantes</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.statItem}>
                      <FaFolderOpen size={16} color="rgba(255,255,255,0.8)" />
                      <span className={styles.statText}>8 projetos</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right: Actions */}
          <div className={styles.actionsSection}>
            <div className={styles.actionsContainer}>
              {isTabletSmallDown ? (
                <IconToggleButton
                  icon={TbChevronLeft}
                  ariaLabel="Voltar"
                  onClick={goBack}
                  variant="ghost"
                  iconSize={24}
                />
              ) : (
                <Button
                  scheme="neutral"
                  variant="ghost"
                  leftIcon={TbChevronLeft}
                  onClick={goBack}
                >
                  Voltar aos Eventos
                </Button>
              )}

              <IconToggleButton
                icon={MdNotifications}
                ariaLabel="Notificações"
                variant="ghost"
                iconSize={20}
              />

              <IconToggleButton
                icon={MdSettings}
                ariaLabel="Configurações"
                variant="ghost"
                iconSize={20}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default CurrentEventLiveHeader;
