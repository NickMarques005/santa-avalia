
import { BaseTemplateItem } from "@/features/templates/types/template-base.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { IconType } from "react-icons";
import { FaGraduationCap } from "react-icons/fa6";
import { RiFileList3Line } from "react-icons/ri";
import { LuChartBarBig } from "react-icons/lu";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
// Mapeia cada variant de template para sua imagem de avatar (quando existe)
// e ícone de fallback.
export const resolveTemplateAvatar = (
  item: BaseTemplateItem,
): { imageUrl?: string; FallbackIcon: IconType } => {
  switch (item.type) {
    case "form":
      return {
        imageUrl: item.data.formSnapshotUrl,
        FallbackIcon: RiFileList3Line,
      };
    case "discipline":
      return {
        imageUrl: item.data.avatarUrl,
        FallbackIcon: FaGraduationCap,
      };
    case "report":
      return { FallbackIcon: LuChartBarBig };
  }
};


export const resolveTemplateTitle = (item: BaseTemplateItem): string =>
  item.type === "discipline" ? item.data.name : item.data.title;

export const resolveTemplateMeta = (item: BaseTemplateItem): string => {
  if (item.type === "form") {
    const updated = item.data.updatedAt
      ? formatRelativeTimeFromNow(item.data.updatedAt)
      : null;
    return updated ? `Editado ${updated}` : `${item.data.sectionsCount} seções`;
  }
  const used = item.data.usageCount > 0 ? `Usado ${item.data.usageCount}x` : null;
  if (item.type === "report") return used ?? `Relatório de ${TYPE_CONFIG[item.data.reportType].label.toLowerCase()}`;
  return used ?? "Disciplina";
};