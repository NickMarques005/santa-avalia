import { useState } from "react";
import { FormPreviewResult } from "@/shared/types/features/form/form.draft.types";
import { usePreviewResultsManager } from "./usePreviewResultsManager";

interface UsePreviewResultLoaderOptions {
  formId: string | null;
}

interface UsePreviewResultLoaderReturn {
  result: FormPreviewResult | null;
  hasResult: boolean;
}

/**
 * Carrega o resultado do formulário de preview salvo no localStorage.
 * Usado na página de resultado para exibir as respostas e dados de scoring do envio do preview.
 */
export const usePreviewResultLoader = (
  options: UsePreviewResultLoaderOptions,
): UsePreviewResultLoaderReturn => {
  const { formId } = options;
  const { loadPreviewResult } = usePreviewResultsManager({ formId });

  const [result] = useState<FormPreviewResult | null>(() => loadPreviewResult());

  return {
    result,
    hasResult: result !== null,
  };
};