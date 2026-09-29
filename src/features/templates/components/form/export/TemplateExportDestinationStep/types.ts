import type { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";

export interface TemplateExportDestinationStepProps {
  /** Ids dos templates a exportar — só usados no destino Google Forms. */
  templateIds: string[];
  /**
   * Dados já disponíveis localmente — a página de biblioteca
   * (FormTemplatesPage) já busca o FormTemplate completo (com `sections`)
   * pra listar, então nunca precisamos refetch aqui.
   */
  preloadedTemplates: FormWithSections[];
  disabled?: boolean;
  /** Chamado após uma ação concluída (download disparado ou export ao Google finalizado/fechado). */
  onDone?: () => void;
}
