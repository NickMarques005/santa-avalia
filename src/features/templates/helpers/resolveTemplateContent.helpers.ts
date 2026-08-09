
import { BaseTemplateItem } from "@/features/templates/types/template-base.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { IconType } from "react-icons";
import { FaGraduationCap } from "react-icons/fa6";
import { RiFileList3Line } from "react-icons/ri";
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
  }
};


export const resolveTemplateTitle = (item: BaseTemplateItem): string =>
  item.type === "form" ? item.data.title : item.data.name;

export const resolveTemplateMeta = (item: BaseTemplateItem): string => {
  if (item.type === "form") {
    const updated = item.data.updatedAt
      ? formatRelativeTimeFromNow(item.data.updatedAt)
      : null;
    return updated ? `Editado ${updated}` : `${item.data.sectionsCount} seções`;
  }
  return item.data.usageCount > 0 ? `Usado ${item.data.usageCount}x` : "Disciplina";
};