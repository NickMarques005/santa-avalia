import { useCallback, useState } from "react";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { ManageDisciplineTemplateOption } from "@/features/templates/constants/manageDisciplineTemplatesDropdown.options";
import { useTemplateDisciplineService } from "@/features/templates/hooks/useTemplateDisciplineService";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { LuArchive, LuTrash2 } from "react-icons/lu";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function useDisciplineTemplateActions() {
  const { archiveTemplate, deleteTemplate, duplicateTemplate } = useTemplateDisciplineService();
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  // Item aguardando seleção de evento — abre o seletor quando setado,
  // fecha (null) quando a escolha é feita ou cancelada. O componente que
  // renderiza o seletor de evento observa esse estado.
  const [addToEventTarget, setAddToEventTarget] =
    useState<TemplateDiscipline | null>(null);

  // Idem, pro sidebar de "Ver Detalhes" (Fase 4) e "Editar" (Fase 5) do
  // plano de templates — ainda não têm painel próprio nesta fase.
  const [viewTarget, setViewTarget] = useState<TemplateDiscipline | null>(null);
  const [editTarget, setEditTarget] = useState<TemplateDiscipline | null>(null);

  const handleArchive = useCallback(
    (item: TemplateDiscipline) => {
      confirmAndRun(
        async () => {
          try {
            await archiveTemplate(item.id);
            success(`${item.name} some da listagem padrão`, "Template arquivado com sucesso");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível arquivar o template."));
          }
        },
        {
          title: "Arquivar template?",
          description: `"${item.name}" será arquivado e some da listagem padrão — pode ser restaurado depois.`,
          confirmText: "Arquivar",
          cancelText: "Cancelar",
          icon: LuArchive,
          iconSize: 32,
        },
      );
    },
    [archiveTemplate, confirmAndRun, success, error],
  );

  const handleDuplicate = useCallback(
    (item: TemplateDiscipline) => {
      confirmAndRun(
        async () => {
          try {
            await duplicateTemplate(item.id);
            success(`Uma cópia de ${item.name} foi criada`, "Template duplicado com sucesso");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível duplicar o template."));
          }
        },
        {
          title: "Duplicar template?",
          description: `Uma cópia de "${item.name}" será criada na sua biblioteca pessoal.`,
          confirmText: "Duplicar",
          cancelText: "Cancelar",
          keepOpenWhileRunning: true,
        },
      );
    },
    [duplicateTemplate, confirmAndRun, success, error],
  );

  const handleDelete = useCallback(
    (item: TemplateDiscipline) => {
      confirmAndRun(
        async () => {
          try {
            await deleteTemplate(item.id);
            success(`${item.name} foi removido da sua biblioteca`, "Template excluído com sucesso");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível excluir o template."));
          }
        },
        {
          title: "Excluir template?",
          description: `Tem certeza que deseja excluir "${item.name}"? Essa ação não pode ser desfeita.`,
          confirmText: "Excluir",
          cancelText: "Cancelar",
          danger: true,
          icon: LuTrash2,
          iconSize: 32,
        },
      );
    },
    [deleteTemplate, confirmAndRun, success, error],
  );

  const handleMenuAction = useCallback(
    (value: ManageDisciplineTemplateOption, item: TemplateDiscipline) => {
      switch (value) {
        case "view":
          setViewTarget(item);
          break;
        case "edit":
          setEditTarget(item);
          break;
        case "addToEvent":
          setAddToEventTarget(item);
          break;
        case "duplicate":
          handleDuplicate(item);
          break;
        case "archive":
          handleArchive(item);
          break;
        case "delete":
          handleDelete(item);
          break;
      }
    },
    [handleArchive, handleDelete, handleDuplicate],
  );

  // A submissão de verdade (aplicar o template a N eventos) fica dentro de
  // AddTemplateToEventsFloatingPanel/useAddTemplateToEvents — aqui só o
  // open/close do painel.
  const cancelAddToEvent = useCallback(() => {
    setAddToEventTarget(null);
  }, []);

  const closeView = useCallback(() => setViewTarget(null), []);
  const closeEdit = useCallback(() => setEditTarget(null), []);

  return {
    handleMenuAction,
    addToEventTarget,
    cancelAddToEvent,
    viewTarget,
    closeView,
    editTarget,
    closeEdit,
    confirmationProps,
  } as const;
}
