import { useCallback, useState } from "react";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { ManageDisciplineTemplateOption } from "@/shared/constants/options/dropdown/templates/manageDisciplineTemplatesDropdown.options";

export function useDisciplineTemplateActions() {
  // Item aguardando seleção de evento — abre o seletor quando setado,
  // fecha (null) quando a escolha é feita ou cancelada. O componente que
  // renderiza o seletor de evento observa esse estado.
  const [addToEventTarget, setAddToEventTarget] =
    useState<TemplateDiscipline | null>(null);

  const handleMenuAction = useCallback(
    (value: ManageDisciplineTemplateOption, item: TemplateDiscipline) => {
      switch (value) {
        case "view":
          console.log("Ver detalhes do template de disciplina:", item.id);
          break;
        case "addToEvent":
          setAddToEventTarget(item);
          break;
        case "archive":
          console.log("Arquivar template de disciplina:", item.id);
          break;
        case "delete":
          console.log("Excluir template de disciplina:", item.id);
          break;
      }
    },
    [],
  );

  const confirmAddToEvent = useCallback(
    (eventId: string) => {
      if (!addToEventTarget) return;
      console.log(
        "Adicionar template de disciplina",
        addToEventTarget.id,
        "ao evento",
        eventId,
      );
      setAddToEventTarget(null);
    },
    [addToEventTarget],
  );

  const cancelAddToEvent = useCallback(() => {
    setAddToEventTarget(null);
  }, []);

  return {
    handleMenuAction,
    addToEventTarget,
    confirmAddToEvent,
    cancelAddToEvent,
  } as const;
}
