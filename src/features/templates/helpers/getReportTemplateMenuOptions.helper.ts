import {
  ReportTemplateMenuOption,
  reportTemplateMenuOptions,
} from "@/features/templates/constants/reportTemplateMenu.options";
import {
  canArchiveOrDeleteTemplate,
  canEditTemplate,
  canPromoteToShared,
  TemplatePermissionSubject,
} from "@/features/templates/helpers/templatePermission.helper";

// Esconde do menu o que o backend recusaria (mesma regra de assertTemplatePermission).
export function getReportTemplateMenuOptions(
  template: TemplatePermissionSubject,
  userId: string | null | undefined,
  isAdmin: boolean,
) {
  return reportTemplateMenuOptions.filter((option) => {
    const value: ReportTemplateMenuOption = option.value;
    if (value === "edit") return canEditTemplate(template, userId, isAdmin);
    if (value === "share") return canPromoteToShared(template, userId, isAdmin);
    if (value === "archive" || value === "delete") return canArchiveOrDeleteTemplate(template, userId, isAdmin);
    return true;
  });
}
