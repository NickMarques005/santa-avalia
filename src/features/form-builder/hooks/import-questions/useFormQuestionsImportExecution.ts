import { useState, useCallback } from "react";
import { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";
import { FormContent } from "@/features/form/types/form-content.types";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import {
  MappedFormImportableItem,
  isMappedSection,
  isMappedContent,
} from "../../types/builder-form-mapping.types";

interface ImportOptions {
  importAfterSelectedItem?: boolean;
}

interface ImportPlan {
  formId: string;
  formTitle: string;
  sections: SectionImportPlan[];
}

interface SectionImportPlan {
  sectionId: string;
  sectionTitle: string;
  shouldImportSection: boolean;
  contents: FormContent[];
}

type InsertionPoint =
  | { mode: "after-section"; sectionId: string }
  | { mode: "after-content"; sectionId: string; afterContentId: string }
  | { mode: "end" };

/**
 * Hook para executar a importação de questões para o formulário atual
 */
export const useFormQuestionsImportExecution = (options?: ImportOptions) => {
  const [isImporting, setIsImporting] = useState(false);

  const importFormQuestions = useFormBuilderStore((s) => s.importFormQuestions);
  const selectedItem = useFormBuilderStore((s) => s.ui.selectedItem);

  /**
   * Determina o ponto de inserção baseado no item selecionado
   */
  const getInsertionPoint = useCallback((): InsertionPoint => {
    if (!options?.importAfterSelectedItem || !selectedItem) {
      return { mode: "end" };
    }

    if (selectedItem.type === "section") {
      return {
        mode: "after-section",
        sectionId: selectedItem.id,
      };
    }

    if (selectedItem.sectionId) {
      return {
        mode: "after-content",
        sectionId: selectedItem.sectionId,
        afterContentId: selectedItem.id,
      };
    }

    return { mode: "end" };
  }, [options?.importAfterSelectedItem, selectedItem]);

  /**
   * Cria um plano de importação organizado por formulário e seção
   */
  const createImportPlan = useCallback(
    (
      selectedItems: MappedFormImportableItem[],
      sourceForms: FormWithSections[]
    ): ImportPlan[] => {
      const plansByForm = new Map<string, ImportPlan>();

      selectedItems.forEach((item) => {
        const sourceForm = sourceForms.find((f) => f.id === item.formId);
        if (!sourceForm) return;

        let formPlan = plansByForm.get(item.formId);
        if (!formPlan) {
          formPlan = {
            formId: item.formId,
            formTitle: sourceForm.title,
            sections: [],
          };
          plansByForm.set(item.formId, formPlan);
        }

        let sectionPlan = formPlan.sections.find(
          (s) => s.sectionId === item.sectionId
        );

        if (!sectionPlan) {
          const sourceSection = sourceForm.sections.find(
            (s) => s.id === item.sectionId
          );

          sectionPlan = {
            sectionId: item.sectionId,
            sectionTitle: sourceSection?.title || "Seção Importada",
            shouldImportSection: false,
            contents: [],
          };
          formPlan.sections.push(sectionPlan);
        }

        if (isMappedSection(item)) {
          sectionPlan.shouldImportSection = true;
          const sourceSection = sourceForm.sections.find(
            (s) => s.id === item.sectionId
          );
          if (sourceSection) {
            sectionPlan.contents = sourceSection.content
              .slice()
              .sort((a, b) => a.order - b.order);
          }
        } else if (isMappedContent(item)) {
          const content = item.data as FormContent;
          if (!sectionPlan.contents.find((c) => c.id === content.id)) {
            sectionPlan.contents.push(content);
          }
        }
      });

      plansByForm.forEach((formPlan) => {
        formPlan.sections.forEach((sectionPlan) => {
          sectionPlan.contents.sort((a, b) => a.order - b.order);
        });
      });

      return Array.from(plansByForm.values());
    },
    []
  );

  /**
   * Executa a importação baseada no plano usando a nova função do store
   */
  const executeImportPlan = useCallback(
    async (plans: ImportPlan[]) => {
      const insertionPoint = getInsertionPoint();
      const hasSelectedItem = insertionPoint.mode !== "end";

      const importData: Array<{
        title: string;
        isNewSection: boolean;
        targetSectionId?: string;
        afterSectionId?: string;
        afterContentId?: string;
        contents: FormContent[];
      }> = [];

      for (const plan of plans) {
        console.log(
          `[ImportExecution] Processando formulário: ${plan.formTitle}`
        );

        for (const sectionPlan of plan.sections) {
          if (sectionPlan.contents.length === 0) continue;

          if (sectionPlan.shouldImportSection) {
            // CASO 1: Seção completa foi selecionada
            console.log(
              `[ImportExecution] Importando seção completa: ${sectionPlan.sectionTitle}`
            );

            if (insertionPoint.mode === "after-section") {
              importData.push({
                title: sectionPlan.sectionTitle,
                isNewSection: true,
                afterSectionId: insertionPoint.sectionId,
                contents: sectionPlan.contents,
              });
            } else if (insertionPoint.mode === "after-content") {
              importData.push({
                title: sectionPlan.sectionTitle,
                isNewSection: true,
                afterSectionId: insertionPoint.sectionId,
                contents: sectionPlan.contents,
              });
            } else {
              importData.push({
                title: sectionPlan.sectionTitle,
                isNewSection: true,
                contents: sectionPlan.contents,
              });
            }
          } else {
            // CASO 2: Apenas conteúdos foram selecionados (sem a seção)
            console.log(
              `[ImportExecution] Importando ${sectionPlan.contents.length} itens avulsos`
            );

            if (hasSelectedItem) {
              if (insertionPoint.mode === "after-content") {
                importData.push({
                  title: "",
                  isNewSection: false,
                  targetSectionId: insertionPoint.sectionId,
                  afterContentId: insertionPoint.afterContentId,
                  contents: sectionPlan.contents,
                });
              } else if (insertionPoint.mode === "after-section") {
                importData.push({
                  title: "",
                  isNewSection: false,
                  targetSectionId: insertionPoint.sectionId,
                  contents: sectionPlan.contents,
                });
              }
            } else {
              // NÃO TEM ITEM SELECIONADO: cria seção "Importado de:"
              console.log(
                `[ImportExecution] Criando seção "Importado de: ${plan.formTitle}"`
              );
              importData.push({
                title: `Importado de: ${plan.formTitle}`,
                isNewSection: true,
                contents: sectionPlan.contents,
              });
            }
          }
        }
      }

      // Executa TODA a importação de uma vez
      importFormQuestions(importData);
    },
    [getInsertionPoint, importFormQuestions]
  );

  /**
   * Executa a importação dos itens selecionados
   */
  const executeImport = useCallback(
    async (selectedItems: MappedFormImportableItem[], sourceForms: FormWithSections[]) => {
      if (selectedItems.length === 0) {
        console.warn("[ImportExecution] Nenhum item selecionado para importar");
        return;
      }

      setIsImporting(true);

      try {
        console.log(
          `[ImportExecution] Importando ${selectedItems.length} itens...`
        );

        const plans = createImportPlan(selectedItems, sourceForms);
        console.log("[ImportExecution] Plano de importação:", plans);

        await executeImportPlan(plans);

        console.log("[ImportExecution] Importação concluída com sucesso!");
      } catch (error) {
        console.error("[ImportExecution] Erro ao importar itens:", error);
        throw error;
      } finally {
        setIsImporting(false);
      }
    },
    [createImportPlan, executeImportPlan]
  );

  return {
    isImporting,
    executeImport,
  };
};