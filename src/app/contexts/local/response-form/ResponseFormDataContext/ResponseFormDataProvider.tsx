import React, { useMemo } from "react";
import { ResponseFormDataProviderProps } from "./types";
import { useAppFormResponses } from "@/shared/hooks/app-form/useAppFormResponses";
import { ResponseFormDataContext } from "./ResponseFormDataContext";

/**
 * Provider de dados do formulário de resposta
 *
 * Responsabilidade única: gerenciar o estado das respostas do formulário
 * e disponibilizá-lo para toda a árvore de providers abaixo.
 */
export const ResponseFormDataProvider: React.FC<ResponseFormDataProviderProps> = ({
  initialResponses,
  onResponseChange,
  children,
}) => {
  const {
    responses,
    updateResponse,
    clearResponses,
    setResponses,
    hasResponses,
  } = useAppFormResponses({
    initialResponses,   // Respostas iniciais (vindas de salvamento anterior)
    onResponseChange,
  });

  const value = useMemo(
    () => ({
      responses,
      updateResponse,
      clearResponses,
      setResponses,
      hasResponses,
    }),
    [responses, updateResponse, clearResponses, setResponses, hasResponses]
  );

  return (
    <ResponseFormDataContext.Provider value={value}>
      {children}
    </ResponseFormDataContext.Provider>
  );
};

ResponseFormDataProvider.displayName = "ResponseFormDataProvider";