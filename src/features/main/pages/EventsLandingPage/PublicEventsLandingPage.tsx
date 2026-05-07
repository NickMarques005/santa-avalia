import React from "react";
import styles from "./PublicEventsLandingPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import {
  mockInProgressEvents,
  mockUpcomingEvents,
  mockCompletedPublicEvents,
} from "@/shared/mocks/publicEventsMockData";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import MidSection from "@/shared/components/composition/section/MidSection";
import SnapCarousel from "@/shared/components/media/carousel/SnapCarousel/SnapCarousel";
import BaseEventCard from "@/shared/components/display/card/event/BaseEventCard/BaseEventCard";
import EventHeroSlider from "./components/EventHeroSlider/EventHeroSlider";
import EventCarouselCard from "./components/EventCarouselCard/EventCarouselCard";
import {
  allEventsPath,
  eventViewPath,
} from "@/shared/constants/paths/main/publicEventPaths";
import { mapCompletedToCardData } from "../../helpers/public-event-mappers";
import images from "@/shared/utils/ui/images/images";

// Número máximo de eventos recentes exibidos no grid da landing
import { LuChevronRight } from "react-icons/lu";

const RECENT_EVENTS_LIMIT = 16;

const PublicEventsLandingPage: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const EVENT_HERO_SLIDER_IMAGE_URL =
    images.main_images.illustration.public_events_seahorse_illustration;
  const recentEvents = mockCompletedPublicEvents.slice(0, RECENT_EVENTS_LIMIT);
  return (
    <div className={styles.page}>
      {/* Hero: eventos em andamento */}
      <section className={styles.heroSection}>
        <EventHeroSlider
          events={mockInProgressEvents}
          mascotImageUrl={EVENT_HERO_SLIDER_IMAGE_URL}
        />
      </section>

      <div className={styles.contentWrapper}>
        <div className={styles.content}>
          {/* Breadcrumb + ação rápida */}
          <div className={styles.topRow}>
            <AppRouteBreadcrumb
              size="sm"
              labelMap={{
                eventos: "Eventos",
              }}
              prefix={{
                to: "/",
                label: "Página Inicial",
              }}
            />
          </div>

          {/* Carrossel de próximos eventos */}
          {mockUpcomingEvents.length > 0 && (
            <MidSection title="Próximos eventos" variant="default">
              <SnapCarousel
                items={mockUpcomingEvents}
                itemWidth={280}
                gap={16}
                renderItem={(event, i) => (
                  <EventCarouselCard
                    event={event}
                    index={i}
                    to={eventViewPath(event.name, event.id)}
                  />
                )}
              />
            </MidSection>
          )}

          {/* Grid de eventos recentes */}
          {recentEvents.length > 0 && (
            <MidSection
              title="Eventos recentes"
              variant="default"
              rightContent={
                <ButtonLink
                  to={allEventsPath()}
                  variant="outline"
                  scheme={"neutral"}
                  radius="rounded"
                  rightIcon={LuChevronRight}
                >
                  Ver todos
                </ButtonLink>
              }
            >
              <BaseGrid
                items={recentEvents}
                renderCard={(event, index) => (
                  <BaseEventCard
                    event={mapCompletedToCardData(event)}
                    key={event.id ?? index}
                    to={eventViewPath(event.name, event.id)}
                  />
                )}
                minCardWidth={isMobileLargeDown ? 160 : 220}
                gap={12}
                maxColumns={4}
                isEmpty={recentEvents.length === 0}
              />
            </MidSection>
          )}
        </div>
      </div>
    </div>
  );
};

export default PublicEventsLandingPage;
