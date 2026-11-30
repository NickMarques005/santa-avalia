import React from "react";
import styles from "./HeaderEventBanner.module.scss";
import { HeaderEventBannerProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useBannerActions } from "./hooks/useBannerActions";
import BannerBackground from "./components/BannerBackground";
import EventStatusIndicator from "@/features/events/subfeatures/edit/pages/EditEventGeneralPage/components/EventStatusIndicator";
import BannerInfoPills from "./components/BannerInfoPills";
import BannerActions from "./components/BannerActions";
import { BiCalendarStar } from "react-icons/bi";
import images from "@/shared/utils/ui/images/images";

const ICON_ILLUSTRATION =
  images.event_images.illustrations.edit_event_icon_banner_illustration;

const HeaderEventBanner: React.FC<HeaderEventBannerProps> = ({ event }) => {
  const { isMobileLargeDown } = useResponsive();
  const { handleShare, handleResourceAction } = useBannerActions(event);

  return (
    <header className={styles.banner}>
      <BannerBackground imageUrl={event.image?.url} eventName={event.name} />

      <div className={styles.content}>
        <div className={styles.identity}>
          {ICON_ILLUSTRATION ? (
            <img
              src={ICON_ILLUSTRATION}
              alt=""
              aria-hidden="true"
              className={styles.eventIllustration}
            />
          ) : (
            <div className={styles.eventIcon} aria-hidden="true">
              <BiCalendarStar size={isMobileLargeDown ? 24 : 28} />
            </div>
          )}

          <div className={styles.titleBlock}>
            <div className={styles.titleLine}>
              <h1 className={styles.eventTitle}>{event.name}</h1>
              <EventStatusIndicator status={event.status} />
            </div>
            {event.shortDescription && (
              <p className={styles.eventDescription}>{event.shortDescription}</p>
            )}
          </div>
        </div>

        <div className={styles.footer}>
          <BannerInfoPills event={event} compact={isMobileLargeDown} />
          <BannerActions
            iconOnly={isMobileLargeDown}
            onShare={handleShare}
            onResourceAction={handleResourceAction}
          />
        </div>
      </div>
    </header>
  );
};

export default HeaderEventBanner;
