import { useMemo } from "react";
import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";
import { BulkTemplateActionResult } from "@/features/templates/types/template-bulk-action.types";
import { useTemplateDisciplineService } from "@/features/templates/hooks/useTemplateDisciplineService";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";

export interface TemplateBulkService {
  bulkArchive: (ids: string[]) => Promise<BulkTemplateActionResult>;
  bulkDelete: (ids: string[]) => Promise<BulkTemplateActionResult>;
}

export type TemplateBulkServiceRegistry = Record<
  TemplatesTabType,
  TemplateBulkService | undefined
>;

/**
 * Registro de serviços de bulk-archive/bulk-delete por tipo de template —
 * "disciplines" e "forms" já têm endpoint real no backend. "reports" fica
 * `undefined` de propósito (sem RDN de Templates de Relatório ainda): o
 * toolbar/useBulkTemplateAction já sabem desabilitar/pular tipos sem serviço
 * registrado, sem precisar de nenhuma mudança quando esse backend existir —
 * só preencher essa entrada aqui.
 */
export function useTemplateBulkServiceRegistry(): TemplateBulkServiceRegistry {
  const templateDisciplineService = useTemplateDisciplineService();
  const templateFormService = useTemplateFormService();

  return useMemo(
    () => ({
      disciplines: {
        bulkArchive: templateDisciplineService.bulkArchiveTemplates,
        bulkDelete: templateDisciplineService.bulkDeleteTemplates,
      },
      forms: {
        bulkArchive: templateFormService.bulkArchiveTemplates,
        bulkDelete: templateFormService.bulkDeleteTemplates,
      },
      reports: undefined,
    }),
    [
      templateDisciplineService.bulkArchiveTemplates,
      templateDisciplineService.bulkDeleteTemplates,
      templateFormService.bulkArchiveTemplates,
      templateFormService.bulkDeleteTemplates,
    ],
  );
}
