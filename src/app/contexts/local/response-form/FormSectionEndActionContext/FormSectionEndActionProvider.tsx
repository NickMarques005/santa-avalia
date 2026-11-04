import React, { useMemo } from "react";
import { FormSectionEndActionContext } from "./FormSectionEndActionContext";
import {
  FormEndInfo,
  FormSectionEndActionContextValue,
  FormSectionEndActionProviderProps,
} from "./types";
import { FormSection } from "@/features/form/types/form.types";

export const FormSectionEndActionProvider: React.FC<
  FormSectionEndActionProviderProps
> = ({ sections, children }) => {
  /**
   * Calcula onde o formulário realmente termina. `sections` já chega só com as seções percorridas
   * (ActiveSectionsGate aplica o fluxo "Após a seção X": enviar/ir para/regras por resposta), então a final é a última.
   */
  const formEndInfo: FormEndInfo = useMemo(() => {
    const finalSectionIndex = sections.length - 1;

    const finalSection = sections[finalSectionIndex];

    if (!finalSection) {
      // Fallback se não houver seções
      return {
        finalSectionIndex: -1,
        finalSectionId: "",
        finalSection: {} as FormSection,
        effectiveSectionsCount: 0,
      };
    }

    return {
      finalSectionIndex,
      finalSectionId: finalSection.id,
      finalSection,
      effectiveSectionsCount: finalSectionIndex + 1,
    };
  }, [sections]);

  /**
   * Verifica se seção está após o ponto de término
   */
  const isSectionAfterEnd = useMemo(
    () => (sectionIndex: number) => {
      return sectionIndex > formEndInfo.finalSectionIndex;
    },
    [formEndInfo.finalSectionIndex]
  );

  /**
   * Verifica se é a seção final
   */
  const isFinalSection = useMemo(
    () => (sectionIndex: number) => {
      return sectionIndex === formEndInfo.finalSectionIndex;
    },
    [formEndInfo.finalSectionIndex]
  );

  /**
   * Retorna apenas seções válidas (até o ponto de término)
   */
  const getValidSections = useMemo(
    () => () => {
      return sections.slice(0, formEndInfo.effectiveSectionsCount);
    },
    [sections, formEndInfo.effectiveSectionsCount]
  );

  /**
   * Verifica se deve mostrar botão submit nesta seção
   */
  const shouldShowSubmitButton = useMemo(
    () => (sectionIndex: number) => {
      return isFinalSection(sectionIndex);
    },
    [isFinalSection]
  );

  const value: FormSectionEndActionContextValue = useMemo(
    () => ({
      formEndInfo,
      isSectionAfterEnd,
      isFinalSection,
      getValidSections,
      shouldShowSubmitButton,
    }),
    [
      formEndInfo,
      isSectionAfterEnd,
      isFinalSection,
      getValidSections,
      shouldShowSubmitButton,
    ]
  );

  return (
    <FormSectionEndActionContext.Provider value={value}>
      {children}
    </FormSectionEndActionContext.Provider>
  );
};

FormSectionEndActionProvider.displayName = "FormSectionEndActionProvider";