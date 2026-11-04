import React from "react";
import styles from "./EventResourceGridSection.module.scss";
import DefaultStatCard from "@/shared/components/display/stats/DefaultStatCard";
import CompactDefaultStatCard from "@/shared/components/display/stats/CompactDefaultStatCard";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { EventResourceGridSectionProps } from "./types";
import {
  RESOURCE_CARD_CONFIGS,
  RESOURCE_PLACEHOLDER,
  RESOURCE_TREND_LABEL,
} from "./constants/resourceCards.constants";
import { formatResourceTrend } from "./helpers/formatResourceTrend";

const EventResourceGridSection: React.FC<EventResourceGridSectionProps> = ({
  eventId,
  resources,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const StatCard = isMobileLargeDown ? CompactDefaultStatCard : DefaultStatCard;

  const cards = RESOURCE_CARD_CONFIGS.map((card) => {
    const stat = resources?.[card.key];
    return (
      <StatCard
        key={card.key}
        title={card.title}
        totalCount={stat?.total ?? RESOURCE_PLACEHOLDER}
        trend={stat ? formatResourceTrend(stat) : undefined}
        trendLabel={stat ? RESOURCE_TREND_LABEL : undefined}
        icon={card.icon}
        to={card.buildTo(eventId)}
      />
    );
  });

  if (isMobileLargeDown) {
    return <div className={styles.mobileGrid}>{cards}</div>;
  }

  return (
    <div className={styles.gridWrapper}>
      <div className={styles.gridContainer}>{cards}</div>
    </div>
  );
};

export default EventResourceGridSection;
