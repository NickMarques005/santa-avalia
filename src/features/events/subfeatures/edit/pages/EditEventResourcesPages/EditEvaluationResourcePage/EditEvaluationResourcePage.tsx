import React, { useCallback, useEffect, useState } from "react";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";
import { useRetainedValue } from "@/shared/hooks/data/useRetainedValue";
import { GridPaginationModel } from "@mui/x-data-grid";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import ResourceStatsBar from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceStatsBar";
import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useGetEventEvaluations } from "@/features/evaluations/services/useGetEventEvaluations.api";
import { downloadEvaluationsCSV } from "@/features/evaluations/helpers/evaluationExport.helpers";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import EventResultsRanking from "./components/EventResultsRanking";
import EventEvaluationsSection from "./components/EventEvaluationsSection";
import DiscardEvaluationPanel from "./components/DiscardEvaluationPanel";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { ReopenEvaluationPanel } from "@/features/evaluations/components/_shared/ReopenEvaluationPanel";
import { useEventEvaluationControls } from "./hooks/useEventEvaluationControls";
import { useEventEvaluationList } from "./hooks/useEventEvaluationList";
import { useEventEvaluationStats } from "./hooks/useEventEvaluationStats";
import { useEventEvaluationActions } from "./hooks/useEventEvaluationActions";
import { FaRegUser } from "react-icons/fa";
import ExternalEvaluatorsSection from "@/features/external-evaluation/components/ExternalEvaluatorsSection";
import { useCurrentEventPhase } from "@/features/events/hooks/useCurrentEventPhase";
import styles from "./EditEvaluationResourcePage.module.scss";

const EditEvaluationResourcePage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const { isClosed } = useCurrentEventPhase();

  const {
    searchControls,
    statusFilterControls,
    flagFilterControls,
    projectFilterControls,
    evaluatorFilterControls,
    sorterControls,
    viewToggleControls,
    isFilterActive,
    onlyMine,
    clearOnlyMine,
  } = useEventEvaluationControls();

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({ page: 0, pageSize: 10 });

  // Volta pra primeira página sempre que busca/filtro/sort mudam — senão sobra uma página que deixou de existir.
  useEffect(() => {
    setPaginationModel((prev) => (prev.page === 0 ? prev : { ...prev, page: 0 }));
  }, [
    searchControls.debouncedSearch,
    statusFilterControls.selected,
    flagFilterControls.selected,
    projectFilterControls.selected,
    evaluatorFilterControls.selected,
    sorterControls.selected,
    onlyMine,
  ]);

  // No grid o pageSize é sempre GRID_PAGE_SIZE, pra fechar as linhas.
  const viewMode = viewToggleControls.selected ?? "grid";
  useEffect(() => {
    if (viewMode === "grid" && paginationModel.pageSize !== GRID_PAGE_SIZE) {
      setPaginationModel((prev) => ({ ...prev, pageSize: GRID_PAGE_SIZE, page: 0 }));
    }
  }, [viewMode, paginationModel.pageSize]);

  const { evaluations, isLoading, isFetching, error, refetch } = useGetEventEvaluations({ eventId, mine: onlyMine });
  const isForbidden = error instanceof DefaultRequestError && error.status === 403;

  const { filtered, items, total, projectOptions, evaluatorOptions } = useEventEvaluationList({
    evaluations,
    search: searchControls.debouncedSearch,
    status: statusFilterControls.selected ?? "all",
    flag: flagFilterControls.selected ?? "all",
    projectId: projectFilterControls.selected ?? "all",
    evaluatorId: evaluatorFilterControls.selected ?? "all",
    sort: sorterControls.selected ?? "recent",
    paginationModel,
  });

  const stats = useEventEvaluationStats(evaluations);
  const hasLoadedOnce = useRetainedValue(isLoading ? undefined : true);
  const { actionHandlers, discardPanelProps, reopenPanelProps, confirmationProps } = useEventEvaluationActions(eventId);

  const handleExport = useCallback(() => {
    const timestamp = new Date().toISOString().split("T")[0];
    downloadEvaluationsCSV(filtered, `avaliacoes-${timestamp}.csv`);
  }, [filtered]);

  // Os stats saem da própria lista; espera só o primeiro carregamento (alternar "só minhas" não volta ao skeleton)
  if (isLoading && !hasLoadedOnce) return <EditEventPageSkeleton />;

  return (
    <div className={styles.mainColumn}>
      <ResourceStatsBar items={stats} />

      <div className={styles.content}>
        {eventId && !isForbidden && <EventResultsRanking eventId={eventId} />}

        {error && !isForbidden ? (
          <EmptyStateFallback
            icon="⚠️"
            title="Não foi possível carregar as avaliações."
            description="Verifique sua conexão e tente de novo."
            size="medium"
            variant="boxed"
            cta={
              <Button scheme="primary" variant="outline" loading={isFetching} onClick={refetch}>
                Tentar novamente
              </Button>
            }
          />
        ) : (
          <EventEvaluationsSection
            items={items}
            total={total}
            isFilterActive={isFilterActive}
            isLoading={isLoading}
            isForbidden={isForbidden}
            searchControls={searchControls}
            statusFilterControls={statusFilterControls}
            flagFilterControls={flagFilterControls}
            projectFilterControls={projectFilterControls}
            projectOptions={projectOptions}
            evaluatorFilterControls={evaluatorFilterControls}
            evaluatorOptions={evaluatorOptions}
            sorterControls={sorterControls}
            viewToggleControls={viewToggleControls}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            onExport={filtered.length > 0 ? handleExport : undefined}
            activeFilters={onlyMine ? [{ id: "only-mine", label: "Minhas avaliações", icon: <FaRegUser size={14} />, onCancel: clearOnlyMine }] : []}
            {...actionHandlers}
            // A lista "Minhas" vem de /evaluations/mine (sem exigir gestão); a completa só carrega pra quem gerencia.
            canManage={!onlyMine}
          />
        )}

        {/* Convite por link (avaliador externo) — também no live (aba Avaliações). Sem gestão: 403 e a seção some. */}
        {eventId && !isForbidden && <ExternalEvaluatorsSection scope={{ kind: "event", eventId }} locked={isClosed} />}
      </div>

      <DiscardEvaluationPanel {...discardPanelProps} />
      <ReopenEvaluationPanel {...reopenPanelProps} />
      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default EditEvaluationResourcePage;
