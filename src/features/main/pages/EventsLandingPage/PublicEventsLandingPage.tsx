import React from "react";
import styles from "./PublicEventsLandingPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import MidSection from "@/shared/components/composition/section/MidSection";
import SnapCarousel from "@/shared/components/media/carousel/SnapCarousel/SnapCarousel";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import BaseEventCard from "@/features/events/components/_cards/BaseEventCard/BaseEventCard";
import { usePublicEventsLanding } from "@/features/events/services/public";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";
import EventHeroSlider from "./components/EventHeroSlider/EventHeroSlider";
import EventsFallbackBanner from "./components/EventsFallbackBanner";
import EventsHeroSkeleton from "./components/EventsHeroSkeleton";
import EventCarouselCard from "./components/EventCarouselCard/EventCarouselCard";
import { useEventsLandingHero } from "./hooks/useEventsLandingHero";
import {
  allEventsPath,
  eventViewPath,
} from "@/features/main/constants/publicEventPaths";
import { mapPublicEventToCardData } from "../../helpers/public-event-mappers";
import { usePageTitle } from "@/shared/hooks/ui/usePageTitle";
import images from "@/shared/utils/ui/images/images";
import { LuChevronRight } from "react-icons/lu";

const PublicEventsLandingPage: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const EVENT_HERO_SLIDER_IMAGE_URL =
    images.main_images.illustration.public_events_seahorse_illustration;

  usePageTitle("Eventos");

  // Um request só: hero (em andamento + a caminho), carrossel (próximos) e grid (recentes) já vêm recortados pela API.
  // `isPending` (e não `isLoading`): a query só dispara depois da sessão global resolver (`usePublicQueryScope`),
  // e até lá `isLoading` é false — o skeleton precisa cobrir essa espera para não piscar o estado vazio.
  const { data: landing, isPending, isFetching, isError, error, refetch } =
    usePublicEventsLanding();

  const { heroKind, heroEvents, upcomingEvents } = useEventsLandingHero(landing, isPending);
  const recentEvents = landing?.recent ?? [];
  const hasNoEvents =
    !!landing &&
    heroEvents.length + upcomingEvents.length + recentEvents.length === 0;

  const renderContent = () => {
    if (isPending) {
      return (
        <>
          <SkeletonBox width={220} height={28} />
          <SkeletonCardGrid items={4} cardMinWidth={220} cardHeight="290px" gridGap={12} />
          <SkeletonBox width={220} height={28} />
          <SkeletonCardGrid items={8} cardMinWidth={220} cardHeight="290px" gridGap={12} />
        </>
      );
    }

    if (isError && !landing) {
      return (
        <PublicRequestErrorState
          error={error}
          subject="os eventos"
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      );
    }

    if (hasNoEvents) {
      return (
        <EmptyStateFallback
          title="Nenhum evento disponível no momento"
          description="Volte em breve para conferir os próximos eventos."
          illustrationSrc={images.state_images.illustrations.small_calendar_empty}
          illustrationAlt="Ilustração de nenhum evento disponível"
          size="medium"
          showCircularBackground
          centered
        />
      );
    }

    return (
      <>
        {/* Carrossel de próximos eventos */}
        {upcomingEvents.length > 0 && (
          <MidSection title="Próximos eventos" variant="default">
            <SnapCarousel
              items={upcomingEvents}
              itemWidth={280}
              gap={16}
              renderItem={(event, i) => (
                <EventCarouselCard
                  event={event}
                  index={i}
                  to={eventViewPath(event.slug)}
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
                  event={mapPublicEventToCardData(event)}
                  key={event.id ?? index}
                  to={eventViewPath(event.slug)}
                />
              )}
              minCardWidth={isMobileLargeDown ? 160 : 220}
              gap={12}
              maxColumns={4}
              isEmpty={recentEvents.length === 0}
            />
          </MidSection>
        )}
      </>
    );
  };

  return (
    <div className={styles.page}>
      {/* Topo: em andamento + a caminho mais próximos; sem nenhum dos dois, o banner de fallback.
          Erro sem dados não vira "sem eventos": o topo some e o conteúdo mostra o erro. */}
      {heroKind && (
        <section className={styles.heroSection}>
          {heroKind === "loading" && <EventsHeroSkeleton />}
          {heroKind === "slider" && (
            <EventHeroSlider events={heroEvents} mascotImageUrl={EVENT_HERO_SLIDER_IMAGE_URL} />
          )}
          {heroKind === "fallback" && <EventsFallbackBanner />}
        </section>
      )}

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

          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default PublicEventsLandingPage;
