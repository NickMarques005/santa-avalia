import React, { useCallback, useMemo } from "react";
import clsx from "clsx";
import styles from "./EvaluationsBoard.module.scss";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import EvaluationSessionHeader from "../EvaluationSessionHeader";
import ProjectEvaluationGroupCard from "../SessionEvaluationsCard/components/ProjectEvaluationGroupCard";
import {
  assignmentRowKey,
  buildEvaluationBoardRows,
  projectRowKey,
  sessionRowKey,
  type EvaluationBoardRow,
} from "@/features/events/helpers/live/buildEvaluationBoardRows";
import type { useBoardExpansion } from "../../hooks/useBoardExpansion";
import type { LiveBoardGroup, LiveBoardSection } from "@/features/events/types/event.live.evaluation.types";

const SECTION_LABELS: Record<Exclude<LiveBoardSection, "unassigned">, string> = {
  active: "Sessões em andamento",
  future: "Próximas sessões",
  ended: "Sessões encerradas",
};

// Carregamentos automáticos por rolagem antes de pedir o clique em "Carregar mais".
const AUTO_LOAD_LIMIT = 3;

interface EvaluationsBoardProps {
  groups: LiveBoardGroup[];
  sectionCounts: Record<LiveBoardSection, number>;
  canGrade: boolean;
  currentUserId?: string;
  // ?projectId=/?evaluationId= ativo (a lista já vem filtrada): abre sessões, projetos e vínculos sozinhos
  focused?: boolean;
  expansion: ReturnType<typeof useBoardExpansion>;
  isLoading: boolean;
  // filtro/busca trocados: a lista anterior fica na tela, esmaecida, até a nova chegar
  isRefreshing: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  isFilterActive: boolean;
}

// Renderer da aba Avaliações: TODAS as avaliações, agrupadas por sessão (contexto secundário) e ordenadas por foco —
// em andamento → próximas → encerradas → sem sessão. A hierarquia é achatada em linhas (seção, sessão, projeto) e
// vai para o VirtualizedList em modo "window": só o que está perto da tela fica no DOM, e as páginas seguintes são
// buscadas por rolagem (depois do limite automático, pelo botão "Carregar mais").
const EvaluationsBoard: React.FC<EvaluationsBoardProps> = ({
  groups,
  sectionCounts,
  canGrade,
  currentUserId,
  focused = false,
  expansion,
  isLoading,
  isRefreshing,
  isLoadingMore,
  hasMore,
  onLoadMore,
  isFilterActive,
}) => {
  const { isExpanded, setExpanded, version } = expansion;

  const isSessionExpanded = useCallback(
    (group: LiveBoardGroup) => {
      const { section, summary } = group;
      // Encerrada/futura com pendência abre sozinha — nada fica escondido sem aviso.
      const defaultValue =
        section === "active" || section === "unassigned" || focused || summary.overdue > 0 || summary.inProgress > 0;
      return isExpanded(sessionRowKey(group), defaultValue);
    },
    [isExpanded, focused],
  );

  const rows = useMemo(
    () => buildEvaluationBoardRows(groups, sectionCounts, isSessionExpanded),
    [groups, sectionCounts, isSessionExpanded],
  );

  const renderRow = (row: EvaluationBoardRow) => {
    if (row.kind === "section") {
      return (
        <h2 className={styles.sectionLabel}>
          {SECTION_LABELS[row.section as Exclude<LiveBoardSection, "unassigned">]}
          <span className={styles.sectionCount}>{row.count}</span>
        </h2>
      );
    }

    if (row.kind === "session") {
      return (
        <EvaluationSessionHeader
          group={row.group}
          expanded={row.expanded}
          onToggle={(expanded) => setExpanded(row.key, expanded)}
        />
      );
    }

    const { group, project } = row;
    const isFirst = group.projects[0]?.projectId === project.projectId;
    const key = projectRowKey(group, project);
    return (
      <div className={styles.projectRow}>
        <ProjectEvaluationGroupCard
          project={project}
          canGrade={canGrade}
          currentUserId={currentUserId}
          dueAt={group.occurrence.endsAt}
          defaultExpanded={isExpanded(key, focused || isFirst)}
          onToggle={(expanded) => setExpanded(key, expanded)}
          isAssignmentExpanded={(id) => isExpanded(assignmentRowKey(id), focused)}
          onAssignmentToggle={(id, expanded) => setExpanded(assignmentRowKey(id), expanded)}
        />
      </div>
    );
  };

  return (
    <div className={clsx(styles.board, isRefreshing && styles.refreshing)} aria-busy={isRefreshing}>
      <VirtualizedList<EvaluationBoardRow>
        items={rows}
        getItemKey={(row) => `${row.key}:${version}`}
        renderItem={renderRow}
        itemHeight={64}
        gap={8}
        hasMore={hasMore}
        isLoadingMore={isLoadingMore}
        onLoadMore={onLoadMore}
        autoLoadLimit={AUTO_LOAD_LIMIT}
        initialLoading={isLoading}
        initialLoadingComponent={<SkeletonCardList cardHeight="64px" gap={8} />}
        isEmpty={!isLoading && groups.length === 0}
        emptyComponent={
          <EmptyStateFallback
            title="Nenhuma avaliação encontrada"
            description={
              isFilterActive
                ? "Nenhuma avaliação corresponde à busca ou aos filtros aplicados."
                : "Quando houver vínculos de avaliação no evento, eles aparecem aqui."
            }
            illustrationSrc={images.state_images.illustrations.small_calendar_empty}
            size="small"
            showCircularBackground
            centered
          />
        }
      />
    </div>
  );
};

export default EvaluationsBoard;
