import React, { useEffect, useState, ReactNode } from "react";
import styles from "./CurrentEventLiveEvaluationsPage.module.scss";
import type { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import DefaultEvaluationGridCard from "@/shared/components/display/card/evaluation/DefaultEvaluationGridCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import { useCurrentEventLive } from "@/features/events/contexts/CurrentLiveEventContext/useCurrentEventLive";
import { mockFetchLiveEventEvaluations } from "@/shared/mocks/liveEventEvaluationsMock";
import { FaClipboardList, FaClock, FaPause, FaSpinner } from "react-icons/fa6";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const evaluationTabs = [
  {
    value: "all",
    label: "Todas",
    iconName: FaClipboardList,
  },
  {
    value: "available",
    label: "Disponíveis",
    iconName: FaClock,
  },
  {
    value: "in_progress",
    label: "Em Andamento",
    iconName: FaSpinner,
  },
  {
    value: "paused",
    label: "Pausadas",
    iconName: FaPause,
  },
  {
    value: "completed",
    label: "Concluídas",
    iconName: FaCheckCircle,
  },
  {
    value: "not_evaluated",
    label: "Não Avaliadas",
    iconName: FaTimesCircle,
  },
] as const;

const CurrentEventLiveEvaluationsPage: React.FC = () => {
  const { event } = useCurrentEventLive();
  const [evaluations, setEvaluations] = useState<FormattedEvaluation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  useEffect(() => {
    if (!event) return;
    const fetchEvaluations = async () => {
      setIsLoading(true);
      try {
        const result = await mockFetchLiveEventEvaluations(event.id, {
          page: 1,
          pageSize: 20,
          status: activeTab === "all" ? undefined : activeTab,
        });
        setEvaluations(result.items);
      } catch (error) {
        console.error("Erro ao carregar avaliações:", error);
        setEvaluations([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvaluations();
  }, [event, activeTab]);

  const handleSelectEvaluation = (evaluation: FormattedEvaluation) => {
    console.log("Abrir avaliação:", evaluation.id);
    // Implementar navegação para página de detalhes da avaliação
  };

  const handleToggleMenu = (evaluationId: string) => {
    setOpenMenuId((prev) => (prev === evaluationId ? null : evaluationId));
  };

  const getEmptyMessage = () => {
    switch (activeTab) {
      case "available":
        return "Você não tem avaliações disponíveis no momento.";
      case "in_progress":
        return "Você não tem avaliações em andamento.";
      case "paused":
        return "Você não tem avaliações pausadas.";
      case "completed":
        return "Você ainda não concluiu nenhuma avaliação.";
      case "not_evaluated":
        return "Não há avaliações não realizadas.";
      default:
        return "Você ainda não tem avaliações atribuídas.";
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Minhas Avaliações</h2>
          <p className={styles.subtitle}>
            Gerencie suas avaliações pendentes e concluídas
          </p>
        </div>

        <div className={styles.tabsWrapper}>
          <BaseTabsBar
            tabs={evaluationTabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            variant="default"
          />
        </div>
      </div>

      <div className={styles.content}>
        <VirtualizedGrid<FormattedEvaluation>
          items={evaluations}
          renderCard={(evaluation) => (
            <DefaultEvaluationGridCard
              key={evaluation.id}
              evaluation={evaluation}
              onClick={() => handleSelectEvaluation(evaluation)}
              onToggleMenu={() => handleToggleMenu(evaluation.id)}
              isMenuOpen={openMenuId === evaluation.id}
            />
          )}
          minCardWidth={320}
          gap={12}
          rowHeight={280}
          initialLoading={isLoading}
          isEmpty={evaluations.length === 0}
          emptyComponent={
            <EmptyStateFallback
              title="Nenhuma avaliação encontrada"
              description={getEmptyMessage()}
              illustrationSrc={
                images.state_images.illustrations.small_calendar_empty
              }
              size="small"
              showCircularBackground={true}
              centered={true}
            />
          }
          className={styles.evaluationsGrid}
          containerStyle={{
            width: "100%",
          }}
          overscan={2}
        />
      </div>
    </div>
  );
};
export default CurrentEventLiveEvaluationsPage;
