import React from "react";
import PrimaryGridStats from "@/shared/components/display/stats/PrimaryGridStats";
import PrimaryGridStatCard from "@/shared/components/display/stats/PrimaryGridStatCard";
import {
  LuClipboardList,
  LuCirclePlay,
  LuLoaderCircle,
  LuTriangleAlert,
} from "react-icons/lu";
import { EvaluationsOverviewSummary } from "@/features/evaluations/types/evaluation.overview.summary.types";

interface EvaluationOverviewStatsProps {
  summary: EvaluationsOverviewSummary;
}

const EvaluationOverviewStats: React.FC<EvaluationOverviewStatsProps> = ({
  summary,
}) => (
  <PrimaryGridStats minCardWidth={230}>
    <PrimaryGridStatCard
      icon={LuClipboardList}
      tone="red"
      value={summary.totalCount}
      title="Total de avaliações"
      description="Todas as avaliações no filtro atual"
      variant={"hero"}
    />
    <PrimaryGridStatCard
      icon={LuCirclePlay}
      tone="blue"
      value={summary.availableCount}
      title="Disponíveis"
      description="Aguardando início"
    />
    <PrimaryGridStatCard
      icon={LuLoaderCircle}
      tone="amber"
      value={summary.inProgressCount}
      title="Em progresso"
      description="Avaliações em andamento"
    />
    <PrimaryGridStatCard
      icon={LuTriangleAlert}
      tone="red"
      value={summary.overdueCount}
      title="Atrasadas"
      description="Fora do prazo"
    />
  </PrimaryGridStats>
);

export default EvaluationOverviewStats;
