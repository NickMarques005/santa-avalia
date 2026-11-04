import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LuArchive, LuShare2, LuTrash2 } from "react-icons/lu";
import { ReportTemplate } from "@/features/templates/types/template-report.types";
import { ReportTemplateMenuOption } from "@/features/templates/constants/reportTemplateMenu.options";
import { useTemplateReportService } from "@/features/templates/hooks/useTemplateReportService";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";

const extractErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error && error.message ? error.message : fallback;

// Query param lido pela página /criar: abre a geração com o template já aplicado.
export const REPORT_TEMPLATE_QUERY_PARAM = "modelo";

export const buildUseReportTemplatePath = (templateId: string) =>
  `${CompleteDesktopPaths.LIBRARY_REPORTS_CREATE}?${REPORT_TEMPLATE_QUERY_PARAM}=${templateId}`;

// Handler único das ações de um template de relatório (card da biblioteca e "usados recentemente").
export function useReportTemplateActions() {
  const service = useTemplateReportService();
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const navigate = useNavigate();

  const [editTarget, setEditTarget] = useState<ReportTemplate | null>(null);

  const handleUse = useCallback((template: Pick<ReportTemplate, "id">) => navigate(buildUseReportTemplatePath(template.id)), [navigate]);

  const handleDuplicate = useCallback(
    (template: ReportTemplate) =>
      confirmAndRun(
        async () => {
          try {
            await service.duplicateTemplate(template.id);
            success(`Uma cópia de ${template.title} foi criada`, "Template duplicado com sucesso");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível duplicar o template."));
          }
        },
        {
          title: "Duplicar template?",
          description: `Uma cópia de "${template.title}" será criada na sua biblioteca pessoal.`,
          confirmText: "Duplicar",
          cancelText: "Cancelar",
          keepOpenWhileRunning: true,
        },
      ),
    [service, confirmAndRun, success, error],
  );

  const handleShare = useCallback(
    (template: ReportTemplate) =>
      confirmAndRun(
        async () => {
          try {
            await service.setVisibility(template.id, "shared");
            success(`${template.title} agora é visível para todos`, "Template compartilhado");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível compartilhar o template."));
          }
        },
        {
          title: "Compartilhar template?",
          description: `"${template.title}" ficará visível e utilizável por qualquer usuário do app. Essa mudança não pode ser desfeita.`,
          confirmText: "Compartilhar",
          cancelText: "Cancelar",
          icon: LuShare2,
          iconSize: 32,
          keepOpenWhileRunning: true,
        },
      ),
    [service, confirmAndRun, success, error],
  );

  const handleArchive = useCallback(
    (template: ReportTemplate) =>
      confirmAndRun(
        async () => {
          try {
            await service.archiveTemplate(template.id);
            success(`${template.title} some da listagem padrão`, "Template arquivado com sucesso");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível arquivar o template."));
          }
        },
        {
          title: "Arquivar template?",
          description: `"${template.title}" será arquivado e some da listagem padrão — pode ser restaurado depois.`,
          confirmText: "Arquivar",
          cancelText: "Cancelar",
          icon: LuArchive,
          iconSize: 32,
          keepOpenWhileRunning: true,
        },
      ),
    [service, confirmAndRun, success, error],
  );

  const handleDelete = useCallback(
    (template: ReportTemplate) =>
      confirmAndRun(
        async () => {
          try {
            await service.deleteTemplate(template.id);
            success(`${template.title} foi removido da sua biblioteca`, "Template excluído com sucesso");
          } catch (e) {
            error(extractErrorMessage(e, "Não foi possível excluir o template."));
          }
        },
        {
          title: "Excluir template?",
          description: `Tem certeza que deseja excluir "${template.title}"? Os relatórios já gerados com ele não são afetados.`,
          confirmText: "Excluir",
          cancelText: "Cancelar",
          danger: true,
          icon: LuTrash2,
          iconSize: 32,
          keepOpenWhileRunning: true,
        },
      ),
    [service, confirmAndRun, success, error],
  );

  const handleMenuAction = useCallback(
    (value: ReportTemplateMenuOption, template: ReportTemplate) => {
      switch (value) {
        case "use":
          return handleUse(template);
        case "edit":
          return setEditTarget(template);
        case "duplicate":
          return handleDuplicate(template);
        case "share":
          return handleShare(template);
        case "archive":
          return handleArchive(template);
        case "delete":
          return handleDelete(template);
      }
    },
    [handleUse, handleDuplicate, handleShare, handleArchive, handleDelete],
  );

  const closeEdit = useCallback(() => setEditTarget(null), []);

  return { handleMenuAction, handleUse, confirmationProps, editTarget, closeEdit } as const;
}

export default useReportTemplateActions;
