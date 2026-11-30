import React from "react";
import clsx from "clsx";
import { useCreateEventPanel } from "@/app/contexts/global/app/event/CreateEventPanelContext";
import { allEventsPath } from "@/features/main/constants/publicEventPaths";
import images from "@/shared/utils/ui/images/images";
import EventsHeroSkeleton from "../EventsHeroSkeleton";
import FallbackBannerBackdrop from "./components/FallbackBannerBackdrop";
import FallbackIllustration from "./components/FallbackIllustration";
import AuthFallbackContent from "./components/AuthFallbackContent";
import VisitorFallbackContent from "./components/VisitorFallbackContent";
import FallbackEventsCarousel from "./components/FallbackEventsCarousel";
import { useEventsFallbackBanner } from "./hooks/useEventsFallbackBanner";
import { useFallbackEventSearch } from "./hooks/useFallbackEventSearch";
import {
  CREATOR_ILLUSTRATION_ICONS,
  DISCOVER_ILLUSTRATION_ICONS,
} from "./constants/fallbackBanner.constants";
import styles from "./EventsFallbackBanner.module.scss";

const ILLUSTRATION_URL = images.main_images.illustration.public_events_fallback_banner_illustration;

/** Banner de /eventos quando não há evento em andamento nem a caminho. */
const EventsFallbackBanner: React.FC = () => {
  const banner = useEventsFallbackBanner();
  const search = useFallbackEventSearch();
  const { open: openCreateEvent } = useCreateEventPanel();

  if (banner.isLoading) return <EventsHeroSkeleton size="fallback" />;

  const { variant, layout, side } = banner;
  const isCreator = variant === "creator";

  return (
    <section className={styles.banner} aria-label="Destaque de eventos">
      <FallbackBannerBackdrop intenseSide={layout === "illustration-first" ? "left" : "right"} />

      <div className={clsx(styles.inner, styles[`layout-${layout}`])}>
        <div className={styles.contentArea}>
          {isCreator ? (
            <AuthFallbackContent onCreateEvent={openCreateEvent} exploreTo={allEventsPath()} />
          ) : (
            <VisitorFallbackContent {...search} viewAllTo={allEventsPath()} />
          )}
        </div>

        <div className={styles.illustrationArea}>
          <FallbackIllustration
            imageUrl={ILLUSTRATION_URL}
            icons={isCreator ? CREATOR_ILLUSTRATION_ICONS : DISCOVER_ILLUSTRATION_ICONS}
          />
        </div>

        {side && (
          <div className={styles.sideArea}>
            <FallbackEventsCarousel {...side} />
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsFallbackBanner;
