import type { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";

export interface ExportDestinationStepProps {
  /** Ids dos forms a exportar — buscados sob demanda (GET forms/import-items), a menos que `preloadedForms` seja informado. */
  formIds: string[];
  /**
   * Dados já disponíveis localmente (ex: form aberto no builder, cujas
   * seções vivem na store — nunca refetch aqui, senão edições ainda não
   * salvas ficariam de fora do export). Quando informado, pula o fetch por
   * `formIds`.
   */
  preloadedForms?: FormWithSections[];
  disabled?: boolean;
  /** Chamado após uma ação concluída (download disparado ou export ao Google finalizado/fechado). */
  onDone?: () => void;
}
