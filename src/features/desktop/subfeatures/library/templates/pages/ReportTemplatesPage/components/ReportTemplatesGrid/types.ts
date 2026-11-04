import { ReportTemplate } from "@/features/templates/types/template-report.types";
import { ReportTemplateMenuOption } from "@/features/templates/constants/reportTemplateMenu.options";

export interface ReportTemplateGridProps {
  templates: ReportTemplate[];
  onMenuAction: (value: ReportTemplateMenuOption, template: ReportTemplate) => void;
  isLoading?: boolean;
  currentUserId?: string | null;
  isAdmin?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  selectionMode?: boolean;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  // Busca/filtro ativo: troca o estado vazio por "nenhum resultado" com atalho pra limpar.
  isFiltered?: boolean;
  onClearFilters?: () => void;
}
