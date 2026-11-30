import React, { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import {
  LuCalendarDays,
  LuCircleCheck,
  LuClock,
  LuPlay,
  LuTrash2,
} from "react-icons/lu";
import pageStyles from "../EditEventPages.module.scss";
import styles from "./EditEventSessionsPage.module.scss";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useCurrentEventPhase } from "@/features/events/hooks/useCurrentEventPhase";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { AssignToSessionPanelProvider } from "@/features/events/subfeatures/edit/contexts/AssignToSessionPanelContext";
import { SessionsEditingPresenceProvider } from "@/features/events/subfeatures/edit/contexts/SessionsEditingPresenceContext";
import { SessionTransferProvider } from "@/features/events/subfeatures/edit/contexts/SessionTransferContext";
import Pagination from "@/shared/components/navigation/pagination/BasePagination/Pagination";
import StatCard from "@/shared/components/composition/stat-card/StatCard";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import StatCardGrid from "@/shared/components/composition/stat-card/StatCardGrid";
import { useEditEventSessionSettings } from "@/features/events/subfeatures/edit/contexts/EditEventSessionSettingsContext";
import SessionsAlertBanners from "./components/SessionsAlertBanners";
import SessionsToolbar from "./components/SessionsToolbar";
import SessionsList from "./components/SessionsList";
import EditEventSessionsPageHeader from "./components/EditEventSessionsPageHeader";
import EditEventSessionControls from "./components/EditEventSessionControls";
import EventScheduleFloatingPanel from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/components/EventScheduleFloatingPanel";
import { useSessionsPageData } from "./hooks/useSessionsPageData";
import { useSessionAssignmentActions } from "./hooks/useSessionAssignmentActions";
import { useSessionInfoActions } from "./hooks/useSessionInfoActions";
import { useSessionsNow } from "./hooks/useSessionsNow";
import { useSessionsWithStatus } from "./hooks/useSessionsWithStatus";
import { useSessionsFilterControls } from "./hooks/useSessionsFilterControls";
import { filterSessionsWithStatus } from "./helpers/filterSessionsWithStatus.helper";
import { resolveSessionDisplayFields } from "./helpers/resolveSessionDisplayFields.helper";
import images from "@/shared/utils/ui/images/images";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

// Quantas sessões o board/lista renderiza por página — sessões são
// múltiplas colunas/linhas independentes (diferente do form builder, que
// carrega uma única entidade grande de uma vez), então paginamos de
// verdade em vez de agregar todas as páginas do backend antes de renderizar.
const SESSIONS_PAGE_SIZE = 12;

// Página de Sessões do evento
const EditEventSessionsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  // Filtro "só desatualizadas" — server-side (entre páginas), diferente da
  // busca/status da página, que filtram só a página atual.
  const [onlyOutdated, setOnlyOutdated] = useState(false);

  const {
    eventId,
    eventStatus,
    sessionMode,
    period,
    sessions,
    assignments,
    projectGroups,
    assignmentsBySession,
    emptySessionsCount,
    unassignedAssignments,
    totalSessions,
    outdatedCount,
    hasSessionCounts,
    sessionsPagination,
    isLoading,
    error,
  } = useSessionsPageData({
    page,
    limit: SESSIONS_PAGE_SIZE,
    orphaned: onlyOutdated ? true : undefined,
  });

  const { isClosed, isStarted, endedLabel } = useCurrentEventPhase();
  const [isEditMode, setIsEditMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const { open: openSettings } = useEditEventSessionSettings();

  const now = useSessionsNow();
  const sessionsWithStatus = useSessionsWithStatus(sessions, now, eventStatus);
  const { searchControls, statusFilterControls, isFilterActive } =
    useSessionsFilterControls();

  // Fase 1 (client-side, restrito à página atual) — ver
  // hooks/useSessionsFilterControls.ts e progress/RDN-3K-*.md item 1.
  const filteredSessionsWithStatus = useMemo(
    () =>
      filterSessionsWithStatus(sessionsWithStatus, {
        search: searchControls.debouncedSearch,
        status: statusFilterControls.selected,
        period,
      }),
    [
      sessionsWithStatus,
      searchControls.debouncedSearch,
      statusFilterControls.selected,
      period,
    ],
  );
  const filteredSessions = useMemo(
    () => filteredSessionsWithStatus.map((item) => item.session),
    [filteredSessionsWithStatus],
  );

  // Contagens por status calculadas só sobre a página atual (12 sessões) —
  // limitação real até o backend entregar contagens agregadas (ver
  // progress/RDN-3K-sessions-page-redesign-backend-sync.md item 2).
  const statusCounts = useMemo(() => {
    const counts = { upcoming: 0, ongoing: 0, ended: 0 };
    sessionsWithStatus.forEach(({ status }) => {
      counts[status] += 1;
    });
    return counts;
  }, [sessionsWithStatus]);

  const handleToggleEditMode = () => {
    setIsEditMode((prev) => !prev);
    setSidebarOpen(false);
  };

  // Volta pra página 1 ao trocar de evento; e corrige a página atual se ela
  // deixar de existir (ex: última sessão da última página foi removida).
  useEffect(() => {
    setPage(1);
  }, [eventId]);

  // Volta pra página 1 ao mudar busca/filtro — uma página filtrada-vazia no
  // meio da paginação seria confusa (ver hooks/useSessionsFilterControls.ts).
  useEffect(() => {
    setPage(1);
  }, [
    searchControls.debouncedSearch,
    statusFilterControls.selected,
    onlyOutdated,
  ]);

  // Resolveu a última desatualizada (sincronizou/removeu) com o filtro ligado:
  // volta para a lista completa em vez de deixar uma tela vazia.
  useEffect(() => {
    if (onlyOutdated && hasSessionCounts && outdatedCount === 0)
      setOnlyOutdated(false);
  }, [onlyOutdated, hasSessionCounts, outdatedCount]);

  useEffect(() => {
    if (sessionsPagination.total > 0 && page > sessionsPagination.totalPages) {
      setPage(sessionsPagination.totalPages);
    }
  }, [page, sessionsPagination.total, sessionsPagination.totalPages]);

  const {
    moveFormAssignmentsToSession,
    unassignFormAssignment,
    confirmAndRun,
    confirmationProps,
    isMoving,
    isUnassigning,
    pendingMoves,
  } = useSessionAssignmentActions({ eventId, assignments, sessions });

  // Injeta uma cópia local (isPending) de cada designação em voo na lista
  // da sua sessão-alvo — só afeta o que é exibido no board, nunca o que é
  // enviado pra API (handleRemoveAllFromSession, por ex., continua usando
  // assignmentsBySession puro, sem essas cópias). Ver
  // useSessionAssignmentActions.pendingMoves.
  const assignmentsBySessionForDisplay = useMemo(() => {
    if (pendingMoves.size === 0) return assignmentsBySession;

    const pendingBySession = new Map<string, SessionFormAssignmentItem[]>();
    for (const [assignmentId, targetSessionId] of pendingMoves) {
      const item = assignments.find((a) => a.assignmentId === assignmentId);
      if (!item) continue;
      const list = pendingBySession.get(targetSessionId) ?? [];
      list.push({ ...item, isPending: true });
      pendingBySession.set(targetSessionId, list);
    }
    if (pendingBySession.size === 0) return assignmentsBySession;

    const merged = new Map(assignmentsBySession);
    for (const [sessionId, pendingItems] of pendingBySession) {
      const existing = merged.get(sessionId) ?? [];
      // Se o refetch já trouxe o item real pra esta sessão mas o efeito de
      // reconciliação (useSessionAssignmentActions) ainda não rodou pra
      // limpar o pendingMoves correspondente, os dois (real + fantasma)
      // coexistiriam por 1 render com o MESMO assignmentId — mesma key,
      // mesmo dragId, e o useDraggable de um dos dois fica com o registro
      // interno do dnd-kit corrompido (só volta ao normal recolhendo/
      // reexpandindo o grupo, forçando remount). Nunca deixa isso
      // acontecer: item real sempre vence, fantasma correspondente é
      // descartado.
      const existingIds = new Set(existing.map((a) => a.assignmentId));
      const dedupedPending = pendingItems.filter(
        (item) => !existingIds.has(item.assignmentId),
      );
      merged.set(sessionId, [...existing, ...dedupedPending]);
    }
    return merged;
  }, [assignmentsBySession, assignments, pendingMoves]);

  const { updateSession, isUpdating: isUpdatingSession } =
    useSessionInfoActions({ eventId });

  const handleRemoveAllFromSession = (sessionId: string) => {
    const items = assignmentsBySession.get(sessionId) ?? [];
    items.forEach((item) => {
      unassignFormAssignment(sessionId, item.assignmentId);
    });
  };

  // Escopado a 1 projeto dentro de 1 sessão — outras sessões onde esse
  // mesmo projeto também tenha formulários designados não são afetadas.
  // Confirmação obrigatória (ação em lote, destrutiva) — a descrição
  // destaca o nome da sessão pra deixar claro que só ELA é afetada.
  const handleRemoveProjectFromSession = async (
    sessionId: string,
    projectId: string,
  ) => {
    const items = (assignmentsBySession.get(sessionId) ?? []).filter(
      (item) => item.projectId === projectId,
    );
    if (items.length === 0) return;

    const session = sessions.find((s) => s.id === sessionId);
    const sessionTitle =
      (session && resolveSessionDisplayFields(session, period).title) ||
      "Sessão sem nome";
    const projectName = items[0].projectName;

    await confirmAndRun(
      async () => {
        await Promise.all(
          items.map((item) =>
            unassignFormAssignment(sessionId, item.assignmentId),
          ),
        );
      },
      {
        title: "Remover formulários desta sessão?",
        description: (
          <>
            Isso vai remover{" "}
            {items.length === 1
              ? "o formulário"
              : `os ${items.length} formulários`}{" "}
            do projeto <strong>{projectName}</strong> designados apenas à sessão{" "}
            <strong>{sessionTitle}</strong>. Formulários deste projeto em outras
            sessões não serão afetados.
          </>
        ),
        danger: true,
        confirmText: "Remover",
        cancelText: "Cancelar",
        icon: LuTrash2,
      },
    );
  };

  if (isLoading) return <EditEventPageSkeleton />;

  if (error) {
    // Só exibimos error.message quando é um erro de API conhecido
    // (DefaultRequestError, com texto pensado para o usuário). Qualquer
    // outra falha (bug de runtime, ex: TypeError) é inesperada por
    // definição — nesse caso preferimos um texto genérico e profissional
    // a vazar mensagem técnica na tela, e registramos o erro real no
    // console para investigação.
    const isKnownApiError = error instanceof DefaultRequestError;
    if (!isKnownApiError) {
      console.error(
        "EditEventSessionsPage: erro inesperado ao carregar sessões",
        error,
      );
    }

    return (
      <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
        <AlertMessage
          dismissible={false}
          variant="danger"
          title="Não foi possível carregar as sessões"
          description={
            isKnownApiError && error.message
              ? error.message
              : "Ocorreu um imprevisto ao carregar as sessões deste evento. Tente novamente em instantes ou recarregue a página."
          }
        />
      </div>
    );
  }

  return (
    <SessionsEditingPresenceProvider eventId={eventId}>
      <AssignToSessionPanelProvider
        sessions={sessions}
        period={period}
        onAssign={moveFormAssignmentsToSession}
      >
        <SessionTransferProvider
          eventId={eventId}
          period={period}
          assignmentsBySession={assignmentsBySession}
        >
          <div
            className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}
          >
            <div className={styles.infoWrapper}>
              <div className={styles.topContent}>
                <EditEventSessionsPageHeader
                  onOpenSchedule={() => setScheduleOpen(true)}
                />
                <StatCardGrid>
                  <StatCard
                    icon={LuCalendarDays}
                    value={totalSessions}
                    label="Total de sessões"
                    accentColor="#ef2828"
                  />
                  <StatCard
                    icon={LuPlay}
                    value={statusCounts.ongoing}
                    label="Em andamento"
                    subLabel="Nesta página"
                    accentColor="#10b981"
                  />
                  <StatCard
                    icon={LuClock}
                    value={statusCounts.upcoming}
                    label="Futuras"
                    subLabel="Nesta página"
                    accentColor="#6366f1"
                  />
                  <StatCard
                    icon={LuCircleCheck}
                    value={statusCounts.ended}
                    label="Encerradas"
                    subLabel="Nesta página"
                    accentColor="#64748b"
                  />
                </StatCardGrid>

                {isClosed ? (
                  <InfoMessage
                    dismissible={false}
                    title={`Evento ${endedLabel}`}
                    description="As sessões ficam somente para consulta depois do fim do evento: nome, vínculos e horários não podem mais ser alterados, e o status de cada sessão é Encerrada."
                  />
                ) : (
                  isStarted && (
                    <InfoMessage
                      dismissible={false}
                      title="Evento em andamento"
                      description="Os vínculos entre sessões, projetos e formulários estão travados desde o início do evento. Nome, descrição e local de cada sessão ainda podem ser editados."
                    />
                  )
                )}

                <SessionsAlertBanners
                  emptySessionsCount={emptySessionsCount}
                  unassignedCount={unassignedAssignments.length}
                  sessionMode={sessionMode}
                  outdatedCount={outdatedCount}
                  isShowingOutdatedOnly={onlyOutdated}
                  onToggleOutdatedOnly={() => setOnlyOutdated((prev) => !prev)}
                />

                <EditEventSessionControls
                  searchControls={searchControls}
                  statusFilterControls={statusFilterControls}
                  resultCount={filteredSessions.length}
                  totalCount={sessions.length}
                  isFilterActive={isFilterActive}
                />

                <SessionsToolbar
                  isEditMode={isEditMode}
                  structureLocked={isStarted}
                  onToggleEditMode={handleToggleEditMode}
                  onOpenSidebar={() => setSidebarOpen(true)}
                  onOpenSettings={openSettings}
                />

                <BaseDivider margin="0" />
              </div>

              <div className={styles.listArea}>
                {totalSessions === 0 ? (
                  <EmptyStateFallback
                    illustrationSrc={
                      images.state_images.illustrations.large_no_event_secondary
                    }
                    title="Nenhuma sessão ainda"
                    description="Sessões são geradas automaticamente a partir do período do evento. Use “Editar Horários do Evento” para configurar os horários e gerar as sessões aqui."
                  />
                ) : filteredSessions.length === 0 ? (
                  <EmptyStateFallback
                    illustrationSrc={
                      images.state_images.illustrations.large_not_found
                    }
                    title="Nenhuma sessão corresponde à busca"
                    description="Os resultados são limitados à página atual. Tente limpar a busca ou o filtro de status."
                  />
                ) : (
                  <>
                    <SessionsList
                      sessions={filteredSessions}
                      assignments={assignments}
                      assignmentsBySession={assignmentsBySessionForDisplay}
                      projectGroups={projectGroups}
                      period={period}
                      now={now}
                      eventStatus={eventStatus}
                      onMove={moveFormAssignmentsToSession}
                      onUnassign={unassignFormAssignment}
                      onRemoveAll={handleRemoveAllFromSession}
                      onRemoveProjectFromSession={
                        handleRemoveProjectFromSession
                      }
                      onUpdateSession={updateSession}
                      isRemovingAll={isMoving}
                      isRemovingProjectFromSession={isUnassigning}
                      isUpdatingSession={isUpdatingSession}
                      isEditMode={isEditMode}
                      structureLocked={isStarted}
                      sidebarOpen={sidebarOpen}
                      onCloseSidebar={() => setSidebarOpen(false)}
                    />

                    <Pagination
                      currentPage={sessionsPagination.page}
                      totalPages={sessionsPagination.totalPages}
                      onPageChange={setPage}
                      className={styles.pagination}
                    />
                  </>
                )}
              </div>
            </div>

            <ConfirmationFloatingPanel {...confirmationProps} />

            <EventScheduleFloatingPanel
              isOpen={scheduleOpen}
              onClose={() => setScheduleOpen(false)}
            />
          </div>
        </SessionTransferProvider>
      </AssignToSessionPanelProvider>
    </SessionsEditingPresenceProvider>
  );
};

export default EditEventSessionsPage;
