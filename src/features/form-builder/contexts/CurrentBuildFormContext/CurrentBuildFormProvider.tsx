import React, { useEffect, useMemo, useCallback } from "react";
import { useParams } from "react-router-dom";
import { CurrentBuildFormContext } from "./index";
import {
  useFormBuilderStore
} from "@/app/stores/form-builder/hooks/useFormBuilderStore";

export const CurrentBuildFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { id: routeId } = useParams<{ id?: string }>();
  const formId = routeId ?? null;

  const initialize = useFormBuilderStore((state) => state.initialize);
  const captureVersionSnapshot = useFormBuilderStore((state) => state.captureVersionSnapshot);

  const formData = useFormBuilderStore((state) => state.formData);
  const relatedEvent = useFormBuilderStore((state) => state.relatedData.relatedEvent);
  const activeCollaborators = useFormBuilderStore((state) => state.collaborators.activeCollaborators);
  const isLoading = useFormBuilderStore((state) => state.ui.isLoading);
  const isLoadingRelated = useFormBuilderStore((state) => state.ui.isLoadingRelated);
  const error = useFormBuilderStore((state) => state.ui.error);
  const lastSavedAt = useFormBuilderStore((state) => state.getLastSavedAt());

  // Seleciona funções de update
  const updateTitleFromStore = useFormBuilderStore((state) => state.updateTitle);
  const updateDescriptionFromStore = useFormBuilderStore((state) => state.updateDescription);

  // inicializa store quando formId muda
  useEffect(() => {
    initialize(formId);

    // Ao trocar de form ou sair do builder (cleanup roda ANTES do próximo
    // `initialize`, com `formData` ainda do form que está sendo deixado —
    // `loadForm` só troca `formData`/`sections` depois do fetch resolver,
    // nunca de forma síncrona), tenta um checkpoint de versão "leave":
    // captureVersionSnapshot já decide sozinha (throttle de 2h + nº de
    // seções/questões alteradas no backend) se vale a pena criar uma versão
    // nova. Best-effort: já engole os próprios erros, nunca deve bloquear a
    // navegação.
    return () => {
      void captureVersionSnapshot("leave");
    };
  }, [formId, initialize, captureVersionSnapshot]);

  const updateFormTitle = useCallback(
    async (title: string) => {
      if (typeof updateTitleFromStore !== 'function') {
        console.error('updateTitle não é uma função! ', updateTitleFromStore);
        throw new Error('updateTitle não está disponível no store');
      }
      await Promise.resolve(updateTitleFromStore(title));
    },
    [updateTitleFromStore]
  );

  const updateFormDescription = useCallback(
    async (description: string) => {
      if (typeof updateDescriptionFromStore !== 'function') {
        console.error('updateDescription não é uma função! ', updateDescriptionFromStore);
        throw new Error('updateDescription não está disponível no store');
      }
      await Promise.resolve(updateDescriptionFromStore(description));
    },
    [updateDescriptionFromStore]
  );


  const value = useMemo(
    () => ({
      formId,
      currentForm: formData,
      relatedEvent,
      activeCollaborators,
      isLoading,
      isLoadingRelated,
      error,
      lastSavedAt,
      updateFormTitle,
      updateFormDescription,
    }),
    [
      formId,
      formData,
      relatedEvent,
      activeCollaborators,
      isLoading,
      isLoadingRelated,
      error,
      lastSavedAt,
      updateFormTitle,
      updateFormDescription,
    ]
  );

  return <CurrentBuildFormContext.Provider value={value}>{children}</CurrentBuildFormContext.Provider>;
};

CurrentBuildFormProvider.displayName = "CurrentBuildFormProvider";