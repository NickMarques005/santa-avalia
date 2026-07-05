import { useCallback } from "react";
import { useEventNavigation } from "@/shared/hooks/navigation/nav-types/useEventNavigation";

interface UseCurrentEventActionsParams {
  eventSlug?: string | null;
  eventId?: string | null;
}

export function useCurrentEventActions({
  eventSlug,
  eventId,
}: UseCurrentEventActionsParams) {
  const { navigateToEventView, navigateToEventEditSub } = useEventNavigation();

  const handleVisualize = useCallback(() => {
    if (!eventSlug) return;
    navigateToEventView(eventSlug);
  }, [navigateToEventView, eventSlug]);

  const handleEdit = useCallback(() => {
    if (!eventSlug) return;
    // Navega para a sub-rota de informações do evento
    navigateToEventEditSub(eventSlug, "INFO");
  }, [navigateToEventEditSub, eventSlug]);

  const handleShare = useCallback(() => {
    if (!eventSlug) return;
    // TODO: abrir modal de compartilhamento
    console.log("[useCurrentEventActions] share", { eventSlug });
  }, [eventSlug]);

  const handleDuplicate = useCallback(() => {
    if (!eventId) return;
    // TODO: chamar serviço de duplicação e redirecionar para o novo evento
    console.log("[useCurrentEventActions] duplicate", { eventId });
  }, [eventId]);

  const handleExport = useCallback(() => {
    if (!eventId) return;
    // TODO: chamar endpoint de exportação (gera zip/csv e faz download)
    console.log("[useCurrentEventActions] export", { eventId });
  }, [eventId]);

  // Ações destrutivas — disponíveis apenas na página de Informações, não no header
  const handleArchive = useCallback(() => {
    if (!eventId) return;
    // TODO: abrir modal de confirmação antes de arquivar
    console.log("[useCurrentEventActions] archive", { eventId });
  }, [eventId]);

  const handleDelete = useCallback(() => {
    if (!eventId) return;
    // TODO: abrir modal de confirmação com digitação do nome antes de excluir
    console.log("[useCurrentEventActions] delete", { eventId });
  }, [eventId]);

  // Handler para o ActionDropdown do header (sem ações destrutivas)
  const handleHeaderMoreAction = useCallback(
    (value: string) => {
      switch (value) {
        case "duplicate":
          handleDuplicate();
          break;
        case "export":
          handleExport();
          break;
        default:
          console.warn("[useCurrentEventActions] ação desconhecida:", value);
      }
    },
    [handleDuplicate, handleExport],
  );

  // Handler completo para a página de Informações (inclui ações destrutivas)
  const handleInfoPageMoreAction = useCallback(
    (value: string) => {
      switch (value) {
        case "duplicate":
          handleDuplicate();
          break;
        case "export":
          handleExport();
          break;
        case "archive":
          handleArchive();
          break;
        case "delete":
          handleDelete();
          break;
        default:
          console.warn("[useCurrentEventActions] ação desconhecida:", value);
      }
    },
    [handleDuplicate, handleExport, handleArchive, handleDelete],
  );

  return {
    handleVisualize,
    handleEdit,
    handleShare,
    handleDuplicate,
    handleExport,
    handleArchive,
    handleDelete,
    handleHeaderMoreAction,
    handleInfoPageMoreAction,
  };
}
