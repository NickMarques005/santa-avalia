import React, { useMemo, useState } from "react";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import PillSelectGroup from "@/shared/components/controls/toggle/group/PillSelectGroup";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar/GenericProgressBar";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { useListMyPresentationEvaluations, useReleasePresentationClaim } from "@/features/presentations/services/presentation.api";
import type {
  Presentation,
  PresentationEvaluationItem,
  PresentationMyEvaluationsFilter,
  PresentationProject,
} from "@/features/presentations/types/presentation.types";
import {
  evaluationPath,
  isProjectReleased,
} from "../../helpers/presentationEvaluation.helpers";
import { presentationTimerMinutes } from "@/features/presentations/helpers/presentationTimer";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import ListPager from "@/shared/components/navigation/pagination/ListPager";
import PresentationMyEvaluationCard, {
  type MyEvaluationAction,
} from "./components/PresentationMyEvaluationCard";
import styles from "./PresentationMyEvaluationsSection.module.scss";
import { MY_EVALUATIONS_PAGE_SIZE as PAGE_SIZE } from "../../hooks/usePresentationGeneralInitialLoading";


const FILTER_LABELS: Record<PresentationMyEvaluationsFilter, string> = {
  all: "Todas",
  todo: "Pendentes",
  in_progress: "Em andamento",
  completed: "Enviadas",
};

interface PresentationMyEvaluationsSectionProps {
  presentation: Presentation;
  projects: PresentationProject[];
}

// O que EU tenho para avaliar: progresso, filtro por situação e um card por avaliação (projeto × formulário).
// Paginada e filtrada no servidor, de 8 em 8.
const PresentationMyEvaluationsSection: React.FC<
  PresentationMyEvaluationsSectionProps
> = ({ presentation, projects }) => {
  const { navigateTo } = useNavigationHelper();
  const [filter, setFilter] = useState<PresentationMyEvaluationsFilter>("all");
  const [page, setPage] = useState(1);
  const [toRelease, setToRelease] = useState<PresentationEvaluationItem | null>(null);
  const release = useReleasePresentationClaim();
  const { success, error } = useRequestToast();
  const isLive = presentation.status === "in_progress";
  // "Revisar após enviar" (padrão ligado): a enviada reabre na tela de avaliar enquanto a apresentação está em andamento.
  const canRevise =
    isLive && presentation.settings?.evaluation?.allowEditAfterSubmit !== false;

  const { data, isLoading, isPlaceholderData } =
    useListMyPresentationEvaluations(presentation.id, {
      page,
      filter,
      limit: PAGE_SIZE,
      live: isLive,
    });
  const items = data?.data ?? [];
  const meta = data?.meta;
  const counts = meta?.counts;
  const projectById = useMemo(
    () => new Map(projects.map((p) => [p.id, p])),
    [projects],
  );

  if (isLoading) return <BaseLoader />;
  // Quem não avalia nada nesta apresentação não vê a seção.
  if (!counts || counts.all === 0) return null;

  const options = (
    Object.keys(FILTER_LABELS) as PresentationMyEvaluationsFilter[]
  )
    .filter((key) => key === "all" || key === filter || counts[key] > 0)
    .map((key) => ({
      value: key,
      label: `${FILTER_LABELS[key]} · ${counts[key]}`,
    }));

  const changeFilter = (next: PresentationMyEvaluationsFilter) => {
    setFilter(next);
    setPage(1);
  };
  const handleAction = (
    item: PresentationEvaluationItem,
    action: MyEvaluationAction,
  ) =>
    action === "release"
      ? setToRelease(item)
      : navigateTo(evaluationPath(item, action === "revise"));

  const confirmRelease = async () => {
    if (!toRelease) return;
    try {
      await release.mutateAsync({ presentationId: presentation.id, evaluationId: toRelease.id });
      success("Você desistiu do formulário — ele voltou a ficar aberto.");
      setToRelease(null);
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível desistir do formulário.");
    }
  };

  return (
    <CustomWrapper fullHeight={false}>
      <ContentSection
        title="Minhas avaliações"
        description="Os formulários que você responde nesta apresentação."
      >
        <div className={styles.summary}>
          <div className={styles.progress}>
            <span className={styles.progressLabel}>
              <strong>{counts.completed}</strong> de {counts.all}{" "}
              {counts.all === 1 ? "enviada" : "enviadas"}
            </span>
            <GenericProgressBar
              progress={(counts.completed / counts.all) * 100}
              height={6}
              color="#de5151"
            />
          </div>
          {options.length > 2 && (
            <PillSelectGroup
              size="sm"
              options={options}
              value={filter}
              onChange={changeFilter}
              name="Filtrar minhas avaliações"
            />
          )}
        </div>

        <div className={styles.scroll}>
          <ul className={styles.grid} aria-busy={isPlaceholderData}>
            {items.map((item) => (
              <PresentationMyEvaluationCard
                key={item.id}
                item={item}
                project={projectById.get(item.projectId)}
                waiting={
                  isLive &&
                  item.status !== "completed" &&
                  !isProjectReleased(presentation, item.projectId)
                }
                isLive={isLive}
                canRevise={canRevise}
                timerMinutes={presentationTimerMinutes(presentation)}
                onAction={handleAction}
              />
            ))}
          </ul>
        </div>

        <ListPager
          meta={meta}
          page={page}
          onPageChange={setPage}
          disabled={isPlaceholderData}
        />
      </ContentSection>

      <ConfirmationFloatingPanel
        isOpen={!!toRelease}
        onClose={() => setToRelease(null)}
        onConfirm={() => void confirmRelease()}
        isLoading={release.isPending}
        title="Desistir deste formulário?"
        description="A avaliação e as respostas que você já deu são apagadas, e o formulário volta a ficar aberto para qualquer participante pegar."
      />
    </CustomWrapper>
  );
};

export default PresentationMyEvaluationsSection;
