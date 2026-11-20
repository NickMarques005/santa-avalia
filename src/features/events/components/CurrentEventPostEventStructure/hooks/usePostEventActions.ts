import { useCallback } from "react";
import { LuArchive } from "react-icons/lu";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { publicEventUrl } from "@/features/main/constants/publicEventPaths";
import { useOpenGenerateReport } from "@/features/reports/hooks/useOpenGenerateReport";
import { eventReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";
import useEventLifecycleService from "@/features/events/hooks/useEventLifecycleService";
import type { ReportFormatType, ReportType } from "@/features/reports/types/report.types";
import type { EventLiveData } from "@/features/events/types/event.live.types";

export interface OpenReportOptions {
  type?: ReportType;
  format?: ReportFormatType;
}

// Ações da página de pós-evento que não são publicação (essa fica em `usePostEventPublication`).
export function usePostEventActions(event: EventLiveData) {
  const { permissions } = event;
  const { navigateToEventView } = useEventNavigation();
  const { navigateToViewEvaluation } = useEvaluationNavigation();
  const { navigateTo } = useNavigationHelper();
  const { copy } = useCopyToClipboard();
  const { show } = useInfoToast();
  const { success, error: toastError } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const openGenerateReport = useOpenGenerateReport();
  const { archiveEvent, isArchiving } = useEventLifecycleService({ id: event.id });

  // RDN Relatórios §5.1: sem `canGenerateReports`, o avaliador com `allowEvaluatorSelfReports` gera só o das
  // próprias avaliações (restrito, sem biblioteca).
  const canGenerateReports = permissions.canGenerateReports;
  const reportsRestricted =
    !canGenerateReports && permissions.canGrade && event.settings?.reports?.allowEvaluatorSelfReports === true;
  const canExport = canGenerateReports || reportsRestricted;
  const isPublished = Boolean(event.resultsPublishedAt);

  const openReport = useCallback(
    ({ type, format }: OpenReportOptions = {}) => {
      const resolvedType = reportsRestricted ? "evaluation" : type;
      const preset =
        resolvedType && format ? { id: `post-event-${resolvedType}-${format}`, title: "", type: resolvedType, format } : undefined;
      openGenerateReport(eventReportOrigin(event), { preset, type: resolvedType, restricted: reportsRestricted });
    },
    [event, openGenerateReport, reportsRestricted],
  );

  const shareResult = useCallback(async () => {
    const ok = await copy(publicEventUrl(event.slug));
    show(ok ? "Link do resultado copiado." : "Não foi possível copiar o link.");
  }, [copy, event.slug, show]);

  const requestArchive = useCallback(() => {
    void confirmAndRun(
      async () => {
        try {
          await archiveEvent();
          success("O evento foi movido para o acervo.", "Evento arquivado");
          navigateToEventView(event.id);
        } catch (err) {
          toastError(err instanceof Error ? err.message : "Erro ao arquivar o evento.");
        }
      },
      {
        title: "Arquivar evento?",
        description: "O evento fica somente leitura e sai das listagens ativas até ser desarquivado.",
        confirmText: "Arquivar",
        cancelText: "Cancelar",
        icon: LuArchive,
        keepOpenWhileRunning: true,
      },
    );
  }, [archiveEvent, confirmAndRun, event.id, navigateToEventView, success, toastError]);

  const openReportsLibrary = useCallback(
    () => navigateTo(getCompleteResourcePath(event.id, "REPORTS")),
    [event.id, navigateTo],
  );

  const openProject = useCallback(
    (projectId: string) => navigateTo(`${getCompleteResourcePath(event.id, "PROJECTS")}/${encodeURIComponent(projectId)}`),
    [event.id, navigateTo],
  );

  return {
    canExport,
    canGenerateReports,
    reportsRestricted,
    canShare: isPublished,
    canArchive: permissions.canEditEvent,
    isArchiving,
    canOpenProject: permissions.canManageResources,
    openReport,
    shareResult,
    requestArchive,
    confirmationProps,
    backToEvent: () => navigateToEventView(event.id),
    openEvaluation: (evaluationId: string) => navigateToViewEvaluation(evaluationId),
    openProject,
    openReportsLibrary,
  };
}

export type PostEventActions = ReturnType<typeof usePostEventActions>;
