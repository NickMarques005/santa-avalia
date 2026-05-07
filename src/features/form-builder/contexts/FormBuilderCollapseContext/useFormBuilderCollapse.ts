import { useContext } from "react";
import { FormBuilderCollapseContext } from "./FormBuilderCollapseContext";
import { UseFormBuilderCollapseReturn } from "../../hooks/collapse-expand/useFormBuilderCollapsingBehavior";

export const useFormBuilderCollapse = (): UseFormBuilderCollapseReturn => {
  const context = useContext(FormBuilderCollapseContext);

  if (!context) {
    throw new Error(
      'useFormBuilderCollapseContext precisa ser usado dentro de FormBuilderCollapseProvider'
    );
  }

  return context;
};