import React from "react";
import styles from "./FormBuilderOverviewBanner.module.scss";
import { FormBuilderBannerStats } from "../../types/form-builder-overview.types";
import { buildFormBuilderStatCards } from "../../helpers/buildFormBuilderStatCards";
import PrimaryGridStatCard from "@/shared/components/display/stats/PrimaryGridStatCard";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

interface FormBuilderOverviewBannerProps {
  stats: FormBuilderBannerStats;
  backgroundImageUrl?: string;
}

const FormBuilderOverviewBanner: React.FC<FormBuilderOverviewBannerProps> = ({
  stats,
  backgroundImageUrl,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const statCards = buildFormBuilderStatCards(stats);
  const imageStyle = backgroundImageUrl
    ? { backgroundImage: `url(${backgroundImageUrl})` }
    : undefined;

  return (
    <div className={styles.banner}>
      {!isMobileLargeDown && (
        <div className={styles.artworkArea} style={imageStyle} aria-hidden="true" />
      )}

      <div className={styles.statsColumn}>
        <div className={styles.statsGrid}>
          {statCards.map((card, index) => (
            <PrimaryGridStatCard
              key={card.title}
              className={styles.statCard}
              icon={card.icon}
              tone={card.tone}
              theme="light"
              variant={index === 0 ? "hero" : "default"}
              layout={isMobileLargeDown ? "inline" : "stacked"}
              value={card.value}
              valueLabel={card.valueLabel}
              title={card.title}
              description={card.description}
              trend={card.trend}
              heroColor={index === 0 ? { from: "#f6833b", to: "#ec4871" } : undefined}
            />
          ))}
        </div>
      </div>

      {isMobileLargeDown && (
        <div className={styles.footer} style={imageStyle} aria-hidden="true" />
      )}
    </div>
  );
};

export default FormBuilderOverviewBanner;
