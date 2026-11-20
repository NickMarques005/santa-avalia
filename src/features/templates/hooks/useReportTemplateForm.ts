import { useMemo, useState } from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useReportConfigDraft, type ReportConfigInitial } from "@/features/reports/hooks/useReportConfigDraft";
import { useTemplateReportService } from "@/features/templates/hooks/useTemplateReportService";
import type { TemplateVisibility } from "@/features/templates/types/template-base.types";
import type { ReportTemplate } from "@/features/templates/types/template-report.types";

const TOP_N_BLOCK_ID = "top_n_highlight";
export const REPORT_TEMPLATE_TITLE_MAX_LENGTH = 120;

// Valores iniciais de um template NOVO (ex.: "Salvar como modelo" a partir de um relatório/painel de geração).
export interface ReportTemplatePrefill {
  title?: string;
  description?: string;
  config: ReportConfigInitial;
}

export interface UseReportTemplateFormParams {
  // Edição: o template existente. Criação: `prefill` (opcional).
  template?: ReportTemplate | null;
  prefill?: ReportTemplatePrefill | null;
  onSaved: (template: ReportTemplate) => void;
}

// Só avança: personal → shared → global (o backend não rebaixa visibilidade) e global é só do admin.
const allowedVisibilities = (current: TemplateVisibility, isAdmin: boolean): TemplateVisibility[] => {
  const order: TemplateVisibility[] = ["personal", "shared", "global"];
  return order.slice(order.indexOf(current)).filter((v) => v !== "global" || isAdmin || current === "global");
};

// Estado + envio do painel de template de relatório (criar/editar). A configuração do relatório em si
// (tipo, formato, peças, agrupar, aparência) é a mesma do painel de geração: `useReportConfigDraft`.
export function useReportTemplateForm({ template, prefill, onSaved }: UseReportTemplateFormParams) {
  const { user } = useUser();
  const isAdmin = user?.role === "administrador";
  const { success, error } = useRequestToast();
  const service = useTemplateReportService();

  const isEditing = !!template;

  const draft = useReportConfigDraft({
    // Template novo (sem prefill) é de evento; os salvos a partir de uma apresentação trazem o contexto.
    context: template?.context ?? prefill?.config.context ?? "event",
    initial: template
      ? {
          type: template.reportType,
          format: template.format,
          blocks: template.blocks,
          topN: template.blockParams?.[TOP_N_BLOCK_ID],
          groupBy: template.groupBy,
          appearance: template.appearance,
        }
      : prefill?.config,
  });

  const [title, setTitle] = useState(template?.title ?? prefill?.title ?? "");
  const [description, setDescription] = useState(template?.description ?? prefill?.description ?? "");
  const [visibility, setVisibility] = useState<TemplateVisibility>(template?.visibility ?? "personal");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const visibilityChoices = useMemo(
    () => allowedVisibilities(template?.visibility ?? "personal", isAdmin),
    [template?.visibility, isAdmin],
  );

  const trimmedTitle = title.trim();
  const validationMessage =
    trimmedTitle.length === 0
      ? "Dê um nome ao template."
      : trimmedTitle.length > REPORT_TEMPLATE_TITLE_MAX_LENGTH
        ? `O nome pode ter até ${REPORT_TEMPLATE_TITLE_MAX_LENGTH} caracteres.`
        : null;

  const submit = async () => {
    if (validationMessage || isSubmitting) return;
    const { context, type, format, blocks, blockParams, groupBy, appearance } = draft.config;
    const payload = {
      title: trimmedTitle,
      description: description.trim() || undefined,
      context,
      reportType: type,
      format,
      blocks,
      // {} / null limpam o que o template tinha (o PATCH ignora campos ausentes)
      blockParams: blockParams ?? {},
      groupBy: groupBy ?? null,
      appearance: appearance ?? null,
    };

    setIsSubmitting(true);
    try {
      let saved = template
        ? await service.updateTemplate(template.id, { ...payload, description: description.trim() })
        : await service.createTemplate(payload);

      if (visibility !== saved.visibility && visibility !== "personal") {
        saved = await service.setVisibility(saved.id, visibility);
      }

      success(`"${trimmedTitle}" ${isEditing ? "foi atualizado" : "foi criado na biblioteca de templates"}`, isEditing ? "Template atualizado" : "Template criado com sucesso");
      onSaved(saved);
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível salvar o template.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isEditing,
    draft,
    title,
    setTitle,
    description,
    setDescription,
    visibility,
    setVisibility,
    visibilityChoices,
    validationMessage,
    isSubmitting,
    submit,
  };
}
