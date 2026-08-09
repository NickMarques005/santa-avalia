import { useCallback } from "react";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { ManageFormTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageFormTemplatesDropdown.options";

// Handler único de ações de FormTemplates. Cobre tanto o clique direto no
// card (que dispara "view" manualmente) quanto o ActionDropdown — o
// consumidor sempre chama a mesma função com (value, item).
export function useFormTemplateActions() {
  const onImportTemplate = useCallback(() => {
    console.log("Importar novo template (ação global, toolbar)");
  }, []);

  const onExportSelected = useCallback(() => {
    console.log("Exportar templates selecionados (ação global, toolbar)");
  }, []);

  const handleMenuAction = useCallback(
    (value: ManageFormTemplatesOption, item: EditFormTemplateItem) => {
      switch (value) {
        case "view":
          console.log("Visualizar template:", item.id);
          break;
        case "edit":
          console.log("Editar template:", item.id);
          break;
        case "duplicate":
          console.log("Duplicar template:", item.id);
          break;
        case "export":
          console.log("Baixar template como arquivo:", item.id);
          break;
        case "archive":
          console.log("Arquivar template:", item.id);
          break;
        case "delete":
          console.log("Excluir template:", item.id);
          break;
      }
    },
    [],
  );

  return {
    onImportTemplate,
    onExportSelected,
    handleMenuAction,
  } as const;
}
