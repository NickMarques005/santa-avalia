import React from "react";
import { MdOutlineAssignment } from "react-icons/md";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import styles from "./ActiveEvaluationsSection.module.scss";
import ActiveEvaluationCard from "./components/ActiveEvaluationCard";
import { useActiveEvaluations } from "./hooks/useActiveEvaluations";

const EvalCardSkeleton: React.FC = () => <div className={styles.skeleton} />;

const ActiveEvaluationsSection: React.FC = () => {
  const { evaluations, isLoading } = useActiveEvaluations();

  return (
    <HomeCardSection
      header={{
        title: "Avaliações em Andamento",
        subtitle: "Sessões abertas no momento",
      }}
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
          title="Nenhuma avaliação em andamento"
          description="Quando avaliadores iniciarem uma sessão, ela aparecerá aqui."
          size="small"
          centered
        />
      ) : (
        <div className={styles.list}>
          {evaluations.map((item) => (
            <ActiveEvaluationCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </HomeCardSection>
  );
};

export default ActiveEvaluationsSection;
