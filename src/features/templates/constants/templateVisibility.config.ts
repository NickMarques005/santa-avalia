import { TemplateVisibility } from "@/features/templates/types/template-base.types";

export interface TemplateVisibilityBadgeProps {
  label: string;
  color: string;
  bgColor: string;
}

// Substitui o antigo badge binário isOfficial (Oficial/Comunidade) — agora
// reflete os 3 níveis reais de visibility (RDN de Templates, seção 2).
const TEMPLATE_VISIBILITY_BADGE: Record<TemplateVisibility, TemplateVisibilityBadgeProps> = {
  personal: { label: "Pessoal", color: "#7125eb", bgColor: "#f8efff" },
  shared: { label: "Compartilhado", color: "#b45309", bgColor: "#fffbeb" },
  global: { label: "Global", color: "#2563eb", bgColor: "#eff6ff" },
};

export function getTemplateVisibilityBadgeProps(
  visibility: TemplateVisibility,
): TemplateVisibilityBadgeProps {
  return TEMPLATE_VISIBILITY_BADGE[visibility];
}
