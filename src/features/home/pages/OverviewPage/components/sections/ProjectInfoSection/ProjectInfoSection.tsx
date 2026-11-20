import React from "react";
import {
  LuTrendingUp,
  LuAward,
  LuChartBar,
  LuCircleCheck,
} from "react-icons/lu";
import styles from "./ProjectInfoSection.module.scss";
import type { HomeScoreDistribution } from "@/features/home/types/home-insights.types";
import ProjectInfoCard from "./components/ProjectInfoCard";
import { getProjectsAboveAverage } from "@/features/home/helpers/getProjectsAboveAverage";

const ProjectInfoSection: React.FC<{ distribution?: HomeScoreDistribution }> = ({ distribution }) => {
  const doc: HomeScoreDistribution = distribution ?? {
    bucket_0_4: 0,
    bucket_5_6: 0,
    bucket_7_8: 0,
    bucket_9_10: 0,
    globalAverage: null,
    evaluatedProjectCount: 0,
    totalProjectCount: 0,
  };
  const { aboveCount, totalCount } = getProjectsAboveAverage(doc);

  const buckets = [
    { label: "0 – 4", value: doc.bucket_0_4 },
    { label: "5 – 6", value: doc.bucket_5_6 },
    { label: "7 – 8", value: doc.bucket_7_8 },
    { label: "9 – 10", value: doc.bucket_9_10 },
  ];

  const globalAvg = doc.globalAverage ?? null;
  const evaluatedCount = doc.evaluatedProjectCount ?? totalCount;
  const unevaluatedCount =
    (doc.totalProjectCount ?? totalCount) - evaluatedCount;
  const coveragePercent = doc.totalProjectCount
    ? Math.round((evaluatedCount / doc.totalProjectCount) * 100)
    : 0;
  // Sem nota nenhuma não há faixa "mais comum".
  const topBucketLabel =
    totalCount > 0 ? buckets.reduce((a, b) => (b.value > a.value ? b : a)).label : "—";

  const cards = [
    {
      icon: <LuChartBar size={16} />,
      label: "Faixa mais comum",
      value: topBucketLabel,
      sub: "bucket com mais projetos",
      accent: "#e84242",
      bg: "#fef2f2",
    },
    {
      icon: <LuCircleCheck size={16} />,
      label: "Cobertura de avaliação",
      value: `${coveragePercent}%`,
      sub:
        unevaluatedCount > 0
          ? `${unevaluatedCount} ainda sem nota`
          : "todos avaliados",
      accent: "#e84242",
      bg: "#fef2f2",
    },
    {
      icon: <LuTrendingUp size={16} />,
      label: "Acima da média",
      value: String(aboveCount),
      sub: `de ${totalCount} projetos (≥ 5.0)`,
      accent: "#e84242",
      bg: "#fef2f2",
    },
    {
      icon: <LuAward size={16} />,
      label: "Nota média geral",
      value: globalAvg !== null ? globalAvg.toFixed(1) : "—",
      sub: "média normalizada (0–10)",
      accent: "#e84242",
      bg: "#fef2f2",
    },
  ];

  return (
    <div className={styles.grid}>
      {cards.map((card) => (
        <ProjectInfoCard key={card.label} {...card} />
      ))}
    </div>
  );
};

export default ProjectInfoSection;
