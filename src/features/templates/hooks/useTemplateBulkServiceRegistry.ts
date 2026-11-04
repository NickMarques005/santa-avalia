import { useMemo } from "react";
import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";
import { BulkTemplateActionResult } from "@/features/templates/types/template-bulk-action.types";
import { useTemplateDisciplineService } from "@/features/templates/hooks/useTemplateDisciplineService";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { useTemplateReportService } from "@/features/templates/hooks/useTemplateReportService";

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
 * Os três tipos têm endpoint real no backend. O toolbar/useBulkTemplateAction
 * continuam sabendo pular tipos sem serviço registrado (`undefined`).
 */
export function useTemplateBulkServiceRegistry(): TemplateBulkServiceRegistry {
  const templateDisciplineService = useTemplateDisciplineService();
  const templateFormService = useTemplateFormService();
  const templateReportService = useTemplateReportService();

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
      reports: {
        bulkArchive: templateReportService.bulkArchiveTemplates,
        bulkDelete: templateReportService.bulkDeleteTemplates,
      },
    }),
    [
      templateDisciplineService.bulkArchiveTemplates,
      templateDisciplineService.bulkDeleteTemplates,
      templateFormService.bulkArchiveTemplates,
      templateFormService.bulkDeleteTemplates,
      templateReportService.bulkArchiveTemplates,
      templateReportService.bulkDeleteTemplates,
    ],
  );
}
