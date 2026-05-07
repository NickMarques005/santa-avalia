import { useState, useCallback } from "react";
import { Form } from "@/shared/types/features/form/form.types";
import { getFormsToImportByIds } from "@/shared/mocks/formsToImportQuestionsMockData";

export const useFormInsertion = (selectedFormIds: Set<string>) => {
  const [isInserting, setIsInserting] = useState(false);
  const [insertedForms, setInsertedForms] = useState<Form[]>([]);

  const insertSelectedForms = useCallback(async () => {
    if (selectedFormIds.size === 0) {
      console.warn("[FormInsertion] Nenhum formulário selecionado");
      return;
    }

    setIsInserting(true);

    try {
      console.log(
        `[FormInsertion] Buscando dados completos de ${selectedFormIds.size} formulários...`
      );

      // Simula delay de busca de API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Busca dados completos dos formulários selecionados
      const formIds = Array.from(selectedFormIds);
      const completeForms = getFormsToImportByIds(formIds);

      if (completeForms.length === 0) {
        console.error("[FormInsertion] Nenhum formulário encontrado");
        return;
      }

      console.log(
        `[FormInsertion] ${completeForms.length} formulários carregados com sucesso`
      );

      // Armazena formulários completos
      setInsertedForms(completeForms);

      // Dispara evento customizado para abrir sidebar de importação
      window.dispatchEvent(
        new CustomEvent("open-import-questions-sidebar", {
          detail: { forms: completeForms },
        })
      );
    } catch (error) {
      console.error("[FormInsertion] Erro ao inserir formulários:", error);
    } finally {
      setIsInserting(false);
    }
  }, [selectedFormIds]);

  /**
   * Limpa formulários inseridos
   */
  const clearInsertedForms = useCallback(() => {
    setInsertedForms([]);
  }, []);

  return {
    isInserting,
    insertedForms,
    insertSelectedForms,
    clearInsertedForms,
  };
};
