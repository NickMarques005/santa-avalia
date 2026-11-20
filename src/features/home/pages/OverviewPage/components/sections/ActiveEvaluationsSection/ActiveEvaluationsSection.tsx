import React from "react";
import { MdOutlineAssignment } from "react-icons/md";
import type { HomeActiveEvaluations } from "@/features/home/types/home-insights.types";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import styles from "./ActiveEvaluationsSection.module.scss";
import ActiveEvaluationCard from "./components/ActiveEvaluationCard";
import { useActiveEvaluations } from "@/features/home/services/homeInsights.api";

const EvalCardSkeleton: React.FC = () => <div className={styles.skeleton} />;

const ActiveEvaluationsSection: React.FC = () => {
  const { data, isLoading } = useActiveEvaluations();
  // Fora dos dias de evento quase nunca há sessão aberta: o back cai para as últimas enviadas ("recent").
  const mode: HomeActiveEvaluations["mode"] = data?.mode ?? "active";
  const evaluations = data?.items ?? [];
  const isRecent = mode === "recent";

  return (
    <HomeCardSection
      header={
        isRecent
          ? { title: "Avaliações Recentes", subtitle: "Últimas enviadas nos seus eventos" }
          : { title: "Avaliações em Andamento", subtitle: "Sessões abertas no momento" }
      }
      className={styles.card}
    >
      {isLoading ? (
        <div className={styles.list}>
          <EvalCardSkeleton />
          <EvalCardSkeleton />
          <EvalCardSkeleton />
        </div>
      ) : evaluations.length === 0 ? (
        <EmptyStateFallback
          icon={<MdOutlineAssignment />}
          title={isRecent ? "Nenhuma avaliação enviada ainda" : "Nenhuma avaliação em andamento"}
          description={
            isRecent
              ? "Quando avaliadores enviarem avaliações nos seus eventos, elas aparecerão aqui."
              : "Quando avaliadores iniciarem uma sessão, ela aparecerá aqui."
          }
          size="small"
          centered
        />
      ) : (
        <div className={styles.list}>
          {evaluations.map((item) => (
            <ActiveEvaluationCard key={item.id} item={item} submitted={isRecent} />
          ))}
        </div>
      )}
    </HomeCardSection>
  );
};

export default ActiveEvaluationsSection;
