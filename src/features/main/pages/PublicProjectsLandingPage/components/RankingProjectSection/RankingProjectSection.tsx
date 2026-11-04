import React from "react";
import styles from "./RankingProjectSection.module.scss";
import StackedCarousel from "@/shared/components/media/carousel/StackedCarousel/StackedCarousel";
import RankingProjectCard from "@/features/projects/components/_cards/RankingProjectCard";
import SkeletonStackedCarousel from "@/shared/components/feedback/skeleton/carousel/SkeletonStackedCarousel";
import MidSection from "@/shared/components/composition/section/MidSection";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";
import { usePublicProjectRanking } from "@/features/projects/services/public";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const RANKING_LIMIT = 10;

// Ranking do evento listável mais recente com resultados PUBLICADOS pelo organizador. Seção opcional: enquanto
// nenhum evento publicou (`data: []`, `meta.event: null`) ela some inteira — nada de skeleton eterno nem "—".
const RankingProjectSection: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const { data, isPending, isError, error, isFetching, refetch } = usePublicProjectRanking({ limit: RANKING_LIMIT });

  const projects = data?.data ?? [];
  const event = data?.meta?.event ?? null;

  const cardWidth = isMobileLargeDown ? 280 : 340;

  if (!isPending && !isError && projects.length === 0) return null;

  return (
    <MidSection
      titleContainer={
        <div className={styles.titleWrapper}>
          <div className={styles.titleContainer}>
            <div className={styles.iconContainer}>
              <span className={styles.trophy}>🏆</span>
            </div>
            <div className={styles.titleInfo}>
              <h2 className={styles.title}>
                {projects.length > 0 ? `Top ${projects.length}` : "Ranking"}
                {event ? ` — ${event.name}` : ""}
              </h2>
              <p className={styles.subtitle}>
                Projetos melhor avaliados pelos nossos colaboradores
              </p>
            </div>
          </div>
        </div>
      }
    >
      <div className={styles.carouselWrapper}>
        {isPending ? (
          <SkeletonStackedCarousel
            cardWidth={cardWidth}
            cardHeight={isMobileLargeDown ? 350 : 420}
            stackCount={3}
          />
        ) : isError && projects.length === 0 ? (
          <PublicRequestErrorState
            error={error}
            subject="o ranking"
            onRetry={() => void refetch()}
            isRetrying={isFetching}
            size="small"
          />
        ) : (
          <StackedCarousel
            items={projects}
            renderCard={(project, _index, isActive) => (
              <RankingProjectCard
                project={project}
                rank={project.rank}
                isActive={isActive}
              />
            )}
            autoPlay
            autoPlayInterval={5000}
            showArrows
            showDots
            cardWidth={cardWidth}
            gap={10}
            maxVisible={5}
          />
        )}
      </div>
    </MidSection>
  );
};

export default RankingProjectSection;
