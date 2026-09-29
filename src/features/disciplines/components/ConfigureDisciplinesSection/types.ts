import { DisciplineDraft } from "@/features/disciplines/constants/disciplineDraftSchema";

export interface ConfigureDisciplinesSectionProps {
  drafts: DisciplineDraft[];
  invalidIds: Record<string, boolean>;
  onRemove: (id: string) => void;
  // O sidebar de configuração (EditDisciplinePanelSidebar) não vive mais
  // aqui dentro — o caller controla a seleção e renderiza o sidebar como
  // overlay de um FloatingPanelWrapper, fora do fluxo/scroll desta seção.
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}
