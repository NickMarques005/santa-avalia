import React, { useCallback, useEffect, useMemo, useState } from "react";
import { LuTrash2 } from "react-icons/lu";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { resourceToastService } from "@/resources/toast/resourceToastService";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { useDeleteOrphanedEventSession } from "@/features/events/services/session/useDeleteOrphanedEventSession.api";
import { usePasteEventSession } from "@/features/events/services/session/usePasteEventSession.api";
import {
  SESSION_COPY_FIELDS,
  getClipboardAssignmentsStillInSource,
  getOwnFieldValues,
} from "@/features/events/helpers/session/sessionTransfer.helpers";
import CopySessionFloatingPanel from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/components/CopySessionFloatingPanel";
import type { CopySessionSelection } from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/components/CopySessionFloatingPanel";
import SyncSessionFloatingPanel from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/components/SyncSessionFloatingPanel";
import PasteSessionConfirmationPanel from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/components/PasteSessionConfirmationPanel";
import type { PasteSessionConfirmation } from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/components/PasteSessionConfirmationPanel";
import { resolveSessionDisplayFields } from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/helpers/resolveSessionDisplayFields.helper";
import { formatSessionTimeLabel } from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/helpers/formatSessionTimeLabel.helper";
import type {
  EventSession,
  SessionClipboard,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";
import { SessionTransferContext } from "./SessionTransferContext";
import { SessionTransferContextValue, SessionTransferProviderProps } from "./types";
import { formatCount } from "@/shared/utils/string/pluralize";

// Copiar/colar/sincronizar/remover sessões desatualizadas (ver
// docs/plans/PLANO_SESSOES_DESATUALIZADAS.md no backend). Concentra o
// clipboard (em memória), o estado dos painéis e as chamadas ao backend — as
// colunas só disparam ações via useSessionTransfer(). Designação é MOVIDA, não
// copiada (um formulário só pode estar em uma sessão), e a sessão
// desatualizada só é removida quando nada ficaria sem sessão sem o usuário
// ter confirmado.
export const SessionTransferProvider: React.FC<SessionTransferProviderProps> = ({
  children,
  eventId,
  period,
  assignmentsBySession,
}) => {
  const { currentEvent } = useCurrentEditEvent();
  // Copiar/sincronizar/colar/remover desatualizada mexem em vínculos — só antes de o evento começar.
  const { canEditSessionStructure: canManageSessions } = useEventManagementPermissions(currentEvent?.event);
  // useResourceToast só repassa para este singleton — usá-lo direto mantém a
  // identidade estável (o hook devolve um objeto novo a cada render e
  // recriaria todos os callbacks do contexto).
  const toast = resourceToastService;

  const [clipboard, setClipboard] = useState<SessionClipboard | null>(null);
  const [copySource, setCopySource] = useState<EventSession | null>(null);
  const [syncSource, setSyncSource] = useState<EventSession | null>(null);
  const [pasteTarget, setPasteTarget] = useState<EventSession | null>(null);

  const pasteMutation = usePasteEventSession();
  // `mutateAsync` tem identidade estável; o objeto da mutation não.
  const { mutateAsync: deleteSession } = useDeleteOrphanedEventSession();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  // Clipboard e painéis não atravessam eventos.
  useEffect(() => {
    setClipboard(null);
    setCopySource(null);
    setSyncSource(null);
    setPasteTarget(null);
  }, [eventId]);

  const assignmentsOf = useCallback(
    (sessionId: string) => assignmentsBySession.get(sessionId) ?? [],
    [assignmentsBySession],
  );

  const assignmentCountBySession = useMemo(() => {
    const counts = new Map<string, number>();
    assignmentsBySession.forEach((items, sessionId) => counts.set(sessionId, items.length));
    return counts;
  }, [assignmentsBySession]);

  const titleOf = useCallback(
    (session: EventSession) => resolveSessionDisplayFields(session, period).title || "Sessão sem nome",
    [period],
  );

  const clearClipboard = useCallback(() => setClipboard(null), []);

  // ----- Copiar -----------------------------------------------------------
  const openCopy = useCallback((session: EventSession) => setCopySource(session), []);

  const handleCopyConfirm = ({ fields, assignmentIds }: CopySessionSelection) => {
    if (!copySource) return;
    setClipboard({
      sourceSessionId: copySource.id,
      fields,
      assignmentIds,
      values: getOwnFieldValues(copySource, fields),
      label: titleOf(copySource),
      dateLabel: formatSessionTimeLabel(copySource),
    });
    setCopySource(null);
    toast.success({
      title: "Informações copiadas",
      message: "Abra o menu de uma sessão atual e escolha “Colar informações copiadas”.",
    });
  };

  // ----- Colar ------------------------------------------------------------
  const requestPaste = useCallback(
    (target: EventSession) => {
      if (!clipboard) return;
      const stillThere = getClipboardAssignmentsStillInSource(
        clipboard,
        assignmentsBySession.get(clipboard.sourceSessionId) ?? [],
      );
      // Outro usuário pode ter movido os formulários copiados desde o "Copiar".
      if (clipboard.fields.length === 0 && stillThere.length === 0) {
        toast.info({
          title: "Nada mais para colar",
          message: "Os formulários copiados já foram movidos para outra sessão.",
        });
        setClipboard(null);
        return;
      }
      setPasteTarget(target);
    },
    [clipboard, assignmentsBySession, toast],
  );

  const handlePasteConfirm = async ({ deleteSource, discardAssignments }: PasteSessionConfirmation) => {
    if (!clipboard || !pasteTarget || !eventId) return;

    const assignmentIds = getClipboardAssignmentsStillInSource(
      clipboard,
      assignmentsOf(clipboard.sourceSessionId),
    ).map((item) => item.assignmentId);

    try {
      const response = await pasteMutation.mutateAsync({
        eventId,
        targetSessionId: pasteTarget.id,
        payload: {
          sourceSessionId: clipboard.sourceSessionId,
          fields: clipboard.fields,
          assignmentIds,
          deleteSource,
          discardAssignments,
        },
      });
      const result = response.data;

      const parts: string[] = [];
      if (clipboard.fields.length > 0) parts.push("informações coladas");
      if (result.movedAssignmentIds.length > 0) {
        parts.push(formatCount(result.movedAssignmentIds.length, "formulário movido", "formulários movidos"));
      }
      toast.success({
        title: `Colado em ${titleOf(pasteTarget)}`,
        message: parts.join(" · ") || "Nada mudou na sessão.",
      });
      if (deleteSource && !result.sourceDeleted) {
        toast.info({
          title: "Sessão desatualizada mantida",
          message: `Ela ainda tem ${formatCount(
            result.remainingAssignments,
            "formulário designado",
            "formulários designados",
          )}.`,
        });
      }

      // Housekeeping do clipboard: a origem removida some; senão, os formulários
      // já movidos saem dele (os campos continuam coláveis em outras sessões).
      const moved = new Set(result.movedAssignmentIds);
      setClipboard((prev) => {
        if (!prev || result.sourceDeleted) return null;
        const remaining = prev.assignmentIds.filter((id) => !moved.has(id));
        return prev.fields.length === 0 && remaining.length === 0
          ? null
          : { ...prev, assignmentIds: remaining };
      });
      setPasteTarget(null);
    } catch (error) {
      if (error instanceof DefaultRequestError && error.code === "SESSION_SOURCE_NOT_FOUND") {
        toast.error({
          title: "A sessão copiada não existe mais",
          message: "Ela foi removida por outra pessoa. Copie novamente a partir de outra sessão.",
        });
        setClipboard(null);
        setPasteTarget(null);
        return;
      }
      toast.error({
        title: "Não foi possível colar",
        message: "Ocorreu um problema ao colar as informações. Tente novamente.",
      });
    }
  };

  // ----- Sincronizar ------------------------------------------------------
  const openSync = useCallback((session: EventSession) => setSyncSource(session), []);

  const handleSyncConfirm = async (targetSessionId: string) => {
    if (!syncSource || !eventId) return;
    try {
      const response = await pasteMutation.mutateAsync({
        eventId,
        targetSessionId,
        payload: {
          sourceSessionId: syncSource.id,
          fields: [...SESSION_COPY_FIELDS],
          assignmentIds: "all",
          deleteSource: true,
          discardAssignments: false,
        },
      });
      const result = response.data;
      const targetTitle = titleOf(result.session);

      if (result.sourceDeleted) {
        toast.success({
          title: "Sessão sincronizada",
          message: `Os dados foram levados para ${targetTitle} e a sessão desatualizada foi removida.`,
        });
        setClipboard((prev) => (prev?.sourceSessionId === syncSource.id ? null : prev));
      } else {
        // Só acontece se surgiram formulários novos na origem no meio do caminho.
        toast.info({
          title: "Sincronizada, mas a sessão desatualizada foi mantida",
          message: `Ela ganhou ${formatCount(
            result.remainingAssignments,
            "formulário designado",
            "formulários designados",
          )} enquanto você sincronizava. Sincronize de novo para levá-los.`,
        });
      }
      setSyncSource(null);
    } catch (error) {
      if (error instanceof DefaultRequestError && error.code === "SESSION_SOURCE_NOT_FOUND") {
        toast.info({
          title: "Sessão já resolvida",
          message: "A sessão desatualizada já tinha sido removida por outra pessoa.",
        });
        setSyncSource(null);
        return;
      }
      toast.error({
        title: "Não foi possível sincronizar",
        message: "Ocorreu um problema ao sincronizar as sessões. Tente novamente.",
      });
    }
  };

  // ----- Remover ----------------------------------------------------------
  const requestDelete = useCallback(
    async (session: EventSession) => {
      if (!eventId) return;
      const items = assignmentsBySession.get(session.id) ?? [];
      const hasItems = items.length > 0;
      const title = titleOf(session);

      await confirmAndRun(
        async () => {
          try {
            // Confirmado o aviso de "ficam sem sessão" abaixo, é seguro descartar.
            await deleteSession({
              eventId,
              sessionId: session.id,
              discardAssignments: hasItems,
            });
            setClipboard((prev) => (prev?.sourceSessionId === session.id ? null : prev));
            toast.success({ title: "Sessão removida", message: `${title} foi removida.` });
          } catch (error) {
            if (error instanceof DefaultRequestError && error.code === "SESSION_HAS_ASSIGNMENTS") {
              // Corrida: surgiram itens depois da confirmação — pede nova revisão.
              toast.error({
                title: "A sessão ganhou itens designados",
                message: "Revise a sessão e tente remover novamente.",
              });
              return;
            }
            toast.error({
              title: "Não foi possível remover a sessão",
              message: "Ocorreu um problema ao remover a sessão. Tente novamente.",
            });
          }
        },
        {
          title: "Remover sessão desatualizada?",
          description: (
            <>
              A sessão <strong>{title}</strong> ({formatSessionTimeLabel(session)}) e as informações
              próprias dela serão removidas.
              {hasItems && (
                <>
                  {" "}
                  <strong>{formatCount(items.length, "formulário designado", "formulários designados")}</strong>{" "}
                  ficará sem sessão — para não perdê-lo, use <strong>Sincronizar</strong> ou{" "}
                  <strong>Copiar</strong> antes.
                </>
              )}{" "}
              Esta ação não pode ser desfeita.
            </>
          ),
          danger: true,
          confirmText: "Remover",
          cancelText: "Cancelar",
          icon: LuTrash2,
          keepOpenWhileRunning: true,
        },
      );
    },
    [eventId, assignmentsBySession, titleOf, confirmAndRun, deleteSession, toast],
  );

  const value = useMemo<SessionTransferContextValue>(
    () => ({
      clipboard,
      clearClipboard,
      canManageSessions,
      openCopy,
      openSync,
      requestPaste,
      requestDelete,
    }),
    [clipboard, clearClipboard, canManageSessions, openCopy, openSync, requestPaste, requestDelete],
  );

  return (
    <SessionTransferContext.Provider value={value}>
      {children}

      <CopySessionFloatingPanel
        isOpen={copySource != null}
        session={copySource}
        assignments={copySource ? assignmentsOf(copySource.id) : []}
        onClose={() => setCopySource(null)}
        onConfirm={handleCopyConfirm}
      />

      <SyncSessionFloatingPanel
        isOpen={syncSource != null}
        eventId={eventId}
        source={syncSource}
        sourceAssignments={syncSource ? assignmentsOf(syncSource.id) : []}
        period={period}
        assignmentCountBySession={assignmentCountBySession}
        isSubmitting={pasteMutation.isPending}
        onClose={() => setSyncSource(null)}
        onConfirm={handleSyncConfirm}
      />

      <PasteSessionConfirmationPanel
        isOpen={pasteTarget != null}
        target={pasteTarget}
        clipboard={clipboard}
        sourceAssignments={clipboard ? assignmentsOf(clipboard.sourceSessionId) : []}
        period={period}
        isSubmitting={pasteMutation.isPending}
        onClose={() => setPasteTarget(null)}
        onConfirm={handlePasteConfirm}
      />

      <ConfirmationFloatingPanel {...confirmationProps} />
    </SessionTransferContext.Provider>
  );
};

SessionTransferProvider.displayName = "SessionTransferProvider";
