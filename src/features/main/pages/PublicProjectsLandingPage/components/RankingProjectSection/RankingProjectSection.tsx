import React, { useEffect, useState } from "react";
import styles from "./RankingProjectSection.module.scss";
import StackedCarousel from "@/shared/components/media/carousel/StackedCarousel/StackedCarousel";
import RankingProjectCard from "@/shared/components/display/card/project/RankingProjectCard";
import SkeletonStackedCarousel from "@/shared/components/feedback/skeleton/carousel/SkeletonStackedCarousel";
import MidSection from "@/shared/components/composition/section/MidSection";
import { PublicProjectRankingItemData } from "@/shared/types/features/project/project.item.types";
import { PUBLIC_PROJECTS_RANKING_MOCK } from "@/shared/mocks/publicProjectsMockData";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const RankingProjectSection: React.FC = () => {
  const [projects, setProjects] = useState<PublicProjectRankingItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const { isMobileLargeDown } = useResponsive();

  const cardWidth = isMobileLargeDown ? 280 : 340;

  useEffect(() => {
    const timer = setTimeout(() => {
      setProjects(PUBLIC_PROJECTS_RANKING_MOCK);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MidSection
      titleContainer={
        <div className={styles.titleWrapper}>
          <div className={styles.titleContainer}>
            <div className={styles.iconContainer}>
              <span className={styles.trophy}>🏆</span>
            </div>
            <div className={styles.titleInfo}>
              <h2 className={styles.title}>Top 10 — Último Evento</h2>
              <p className={styles.subtitle}>
                Projetos melhor avaliados pelos nossos colaboradores
              </p>
            </div>
          </div>
        </div>
      }
    >
      <div className={styles.carouselWrapper}>
        {loading ? (
          <SkeletonStackedCarousel
            cardWidth={cardWidth}
            cardHeight={isMobileLargeDown ? 350 : 420}
            stackCount={3}
          />
        ) : (
          <StackedCarousel
            items={projects}
            renderCard={(project, index, isActive) => (
              <RankingProjectCard
                project={project}
                rank={index + 1}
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
