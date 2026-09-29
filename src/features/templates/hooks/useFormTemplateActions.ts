import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LuArchive, LuTrash2 } from "react-icons/lu";
import { EditFormTemplateItem, FormTemplate } from "@/features/templates/types/template-form.types";
import { ManageFormTemplatesOption } from "@/features/templates/constants/manageFormTemplatesDropdown.options";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

interface UseFormTemplateActionsParams {
  templates: FormTemplate[];
}

// Handler único de ações de FormTemplates — mesmo padrão de
// useDisciplineTemplateActions, com duplicate/export a mais (próprios de
// form template) e "view" navegando pra rota de detalhe (F7) em vez de
// abrir sidebar, já que aqui há conteúdo (sections) que vale a pena
// visualizar de verdade, diferente de disciplina.
//
// Promovido de FormTemplatesPage/hooks pra cá (features/templates/hooks)
// porque também é usado por FormTemplateDetailsPage (ActionDropdown do
// header) — mesmo handler, os dois passam `templates` com o(s) template(s)
// que têm à mão (lista completa ali, `[template]` aqui).
export function useFormTemplateActions({ templates }: UseFormTemplateActionsParams) {
  const templateFormService = useTemplateFormService();
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const navigate = useNavigate();

  const [editTarget, setEditTarget] = useState<FormTemplate | null>(null);
  const [exportTarget, setExportTarget] = useState<FormTemplate | null>(null);

  const findTemplate = useCallback((id: string) => templates.find((t) => t.id === id) ?? null, [templates]);

  const handleView = useCallback(
    (id: string) => {
      navigate(`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios/${id}`);
    },
    [navigate],
  );

  const handleEdit = useCallback(
    (id: string) => {
      const template = findTemplate(id);
      if (template) setEditTarget(template);
    },
    [findTemplate],
  );

  const handleDuplicate = useCallback(
    (item: EditFormTemplateItem) => {
      confirmAndRun(
        async () => {
          try {
            await templateFormService.duplicateTemplate(item.id);
            success(`Uma cópia de ${item.title} foi criada`, "Template duplicado com sucesso");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível duplicar o template."));
          }
        },
        {
          title: "Duplicar template?",
          description: `Uma cópia de "${item.title}" será criada na sua biblioteca pessoal.`,
          confirmText: "Duplicar",
          cancelText: "Cancelar",
          keepOpenWhileRunning: true,
        },
      );
    },
    [templateFormService, confirmAndRun, success, error],
  );

  const handleExport = useCallback(
    (id: string) => {
      const template = findTemplate(id);
      if (template) setExportTarget(template);
    },
    [findTemplate],
  );

  const handleArchive = useCallback(
    (item: EditFormTemplateItem) => {
      confirmAndRun(
        async () => {
          try {
            await templateFormService.archiveTemplate(item.id);
            success(`${item.title} some da listagem padrão`, "Template arquivado com sucesso");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível arquivar o template."));
          }
        },
        {
          title: "Arquivar template?",
          description: `"${item.title}" será arquivado e some da listagem padrão — pode ser restaurado depois.`,
          confirmText: "Arquivar",
          cancelText: "Cancelar",
          icon: LuArchive,
          iconSize: 32,
          keepOpenWhileRunning: true,
        },
      );
    },
    [templateFormService, confirmAndRun, success, error],
  );

  const handleDelete = useCallback(
    (item: EditFormTemplateItem) => {
      confirmAndRun(
        async () => {
          try {
            await templateFormService.deleteTemplate(item.id);
            success(`${item.title} foi removido da sua biblioteca`, "Template excluído com sucesso");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível excluir o template."));
          }
        },
        {
          title: "Excluir template?",
          description: `Tem certeza que deseja excluir "${item.title}"? Essa ação não pode ser desfeita.`,
          confirmText: "Excluir",
          cancelText: "Cancelar",
          danger: true,
          icon: LuTrash2,
          iconSize: 32,
          keepOpenWhileRunning: true,
        },
      );
    },
    [templateFormService, confirmAndRun, success, error],
  );

  const handleMenuAction = useCallback(
    (value: ManageFormTemplatesOption, item: EditFormTemplateItem) => {
      switch (value) {
        case "view":
          handleView(item.id);
          break;
        case "edit":
          handleEdit(item.id);
          break;
        case "duplicate":
          handleDuplicate(item);
          break;
        case "export":
          handleExport(item.id);
          break;
        case "archive":
          handleArchive(item);
          break;
        case "delete":
          handleDelete(item);
          break;
      }
    },
    [handleView, handleEdit, handleDuplicate, handleExport, handleArchive, handleDelete],
  );

  const closeEdit = useCallback(() => setEditTarget(null), []);
  const closeExport = useCallback(() => setExportTarget(null), []);

  return {
    handleMenuAction,
    confirmationProps,
    editTarget,
    closeEdit,
    exportTarget,
    closeExport,
  } as const;
}

export default useFormTemplateActions;
