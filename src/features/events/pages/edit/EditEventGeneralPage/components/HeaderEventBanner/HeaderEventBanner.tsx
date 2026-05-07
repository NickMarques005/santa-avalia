import React from "react";
import styles from "./HeaderEventBanner.module.scss";
import { HeaderEventBannerProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import {
  formatFullDateTime,
  formatHourFromISOString,
} from "@/shared/utils/date/formatDate";
import StatusEventContainer from "../StatusEventContainer";
import EventInfoBalloon from "../EventInfoBalloon";
import StatusEventBalloon from "../StatusEventBalloon";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { FaCalendarDays, FaClock, FaLocationDot } from "react-icons/fa6";

const HeaderEventBanner: React.FC<HeaderEventBannerProps> = ({ event }) => {
  const { isTabletSmallDown } = useResponsive();
  const getFirstEventTime = (): string | null => {
    if (!event.period?.slots || event.period.slots.length === 0) return null;
    const firstSlot = event.period.slots[0];
    if (!firstSlot.startTime) return null;
    const dateBase =
      event.period.startDate || new Date().toISOString().split("T")[0];
    const isoString = `${dateBase}T${firstSlot.startTime}:00`;
    return formatHourFromISOString(isoString);
  };
  const getLocation = () => {
    if (!event.location?.name) return "Local não definido";
    return event.location.name;
  };
  const handlePublish = () => {
    console.log("Publicar evento");
  };
  const firstEventTime = getFirstEventTime();
  return (
    <div className={styles.banner}>
      <div className={styles.background}>
        <div className={styles.gradient} />
        {event.image?.url ? (
          <div className={styles.imgContainer}>
            <div className={styles.eventImageWrapper}>
              <img
                src={event.image.url}
                alt={event.name}
                className={styles.eventImage}
              />
            </div>
          </div>
        ) : (
          <div className={styles.imgContainer}>
            <div className={styles.eventImageWrapper}>
              <div className={styles.placeholderIllustration}>
                <img
                  src={
                    images.main_images.illustration
                      .main_page_highlights_illustration
                  }
                  alt="Ilustração do evento"
                  className={styles.placeholderIllustrationImage}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.topSection}>
          {isTabletSmallDown ? (
            <EventInfoBalloon
              event={event}
              variant="dark"
              placement="bottom-start"
            />
          ) : (
            <div className={styles.infoEventContainer}>
              <div className={styles.dateTimeGroup}>
                <div className={styles.dateContainer}>
                  <FaCalendarDays size={13} color="rgba(255, 255, 255, 0.9)" />
                  <span className={styles.infoText}>
                    {event.period?.startDate
                      ? formatFullDateTime(event.period.startDate)
                      : "Data não definida"}
                  </span>
                </div>

                <div className={styles.timeContainer}>
                  <FaClock size={13} color="rgba(255, 255, 255, 0.9)" />
                  <span className={styles.infoText}>
                    {firstEventTime || "Horário não configurado"}
                  </span>
                </div>
              </div>

              <div className={styles.localContainer}>
                <FaLocationDot size={13} color="rgba(255, 255, 255, 0.9)" />
                <span className={styles.infoText}>{getLocation()}</span>
              </div>
            </div>
          )}

          {isTabletSmallDown ? (
            <StatusEventBalloon
              isReady={false}
              status={event.status}
              onPublish={handlePublish}
              variant="dark"
              placement="bottom-end"
            />
          ) : (
            <StatusEventContainer
              isReady={false}
              status={event.status}
              onPublish={handlePublish}
            />
          )}
        </div>

        <div className={styles.bottomSection}>
          <div className={styles.infoContent}>
            <h1 className={styles.eventTitle}>{event.name}</h1>
            <p className={styles.eventDescription}>{event.shortDescription}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderEventBanner;
