import React from "react";
import clsx from "clsx";
import pageStyles from "../../../EditEventPages.module.scss";
import gridStyles from "../EventResourceGridSection/EventResourceGridSection.module.scss";
import styles from "./EditEventGeneralSkeleton.module.scss";
import { SkeletonBox } from "@/shared/components/feedback/skeleton";
import ContentLoader from "@/shared/components/feedback/loader/ContentLoader";
import DefaultStatCard from "@/shared/components/display/stats/DefaultStatCard";
import CompactDefaultStatCard from "@/shared/components/display/stats/CompactDefaultStatCard";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import {
  RESOURCE_CARD_CONFIGS,
  RESOURCE_TREND_LABEL,
} from "../EventResourceGridSection/constants/resourceCards.constants";

/** Banner + grid dos stat cards de recursos no layout real; o resto da Geral fica num loader. */
const EditEventGeneralSkeleton: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const StatCard = isMobileLargeDown ? CompactDefaultStatCard : DefaultStatCard;

  // O card real (invisível) dá a altura exata em qualquer largura; o shimmer cobre a célula.
  const cards = RESOURCE_CARD_CONFIGS.map((card, i) => (
    <div key={card.key} className={styles.statCell}>
      <div className={styles.statGhost}>
        <StatCard title={card.title} totalCount={0} trend="+0" trendLabel={RESOURCE_TREND_LABEL} icon={card.icon} />
      </div>
      <SkeletonBox className={styles.statShimmer} radius="16px" animationDelay={`${i * 0.05}s`} />
    </div>
  ));

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)} aria-hidden>
      <SkeletonBox className={styles.banner} radius="18px" />
      {isMobileLargeDown ? (
        <div className={gridStyles.mobileGrid}>{cards}</div>
      ) : (
        <div className={gridStyles.gridWrapper}>
          <div className={gridStyles.gridContainer}>{cards}</div>
        </div>
      )}
      <ContentLoader />
    </div>
  );
};

export default EditEventGeneralSkeleton;
