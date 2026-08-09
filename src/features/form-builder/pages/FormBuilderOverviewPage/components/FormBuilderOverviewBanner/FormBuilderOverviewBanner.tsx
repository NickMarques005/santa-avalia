import React from "react";
import styles from "./FormBuilderOverviewBanner.module.scss";
import { FormBuilderBannerStats } from "../../types/form-builder-overview.types";
import { buildFormBuilderStatCards } from "../../helpers/buildFormBuilderStatCards";
import PrimaryGridStatCard from "@/shared/components/display/stats/PrimaryGridStatCard";

interface FormBuilderOverviewBannerProps {
  stats: FormBuilderBannerStats;
  backgroundImageUrl?: string;
}

const FormBuilderOverviewBanner: React.FC<FormBuilderOverviewBannerProps> = ({
  stats,
  backgroundImageUrl,
}) => {
  const statCards = buildFormBuilderStatCards(stats);

  return (
    <div className={styles.banner}>
      <div
        className={styles.artworkArea}
        style={
          backgroundImageUrl
            ? { backgroundImage: `url(${backgroundImageUrl})` }
            : undefined
        }
        aria-hidden="true"
      />

      <div className={styles.statsColumn}>
        {statCards.map((card, index) => (
          <PrimaryGridStatCard
            key={card.title}
            icon={card.icon}
            tone={card.tone}
            theme="light"
            variant={index === 0 ? "hero" : "default"}
            layout="stacked"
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
  );
};

export default FormBuilderOverviewBanner;
