import React from "react";
import { LuMedal } from "react-icons/lu";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import styles from "./EvaluatorRankingSection.module.scss";
import EvaluatorRankCard from "./components/EvaluatorRankingCard";
import { useEvaluatorRanking } from "./hooks/useEvaluatorRanking";

const EvaluatorRankingSection: React.FC = () => {
  const { evaluators, isLoading } = useEvaluatorRanking();

  return (
    <HomeCardSection
      header={{
        title: "Ranking de Avaliadores",
        subtitle: "Ordenado por avaliações concluídas",
      }}
      className={styles.card}
    >
      <div className={styles.listScroll}>
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={styles.skeleton} />
          ))
        ) : evaluators.length === 0 ? (
          <EmptyStateFallback
            icon={<LuMedal />}
            title="Nenhum avaliador encontrado"
            description="O ranking aparecerá quando houver avaliações concluídas."
            size="small"
            centered
          />
        ) : (
          evaluators.map((item, i) => (
            <EvaluatorRankCard key={item.id} item={item} rank={i + 1} />
          ))
        )}
      </div>
    </HomeCardSection>
  );
};

export default EvaluatorRankingSection;
