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

  const formData = useFormBuilderStore((state) => state.formData);
  const relatedEvent = useFormBuilderStore((state) => state.relatedData.relatedEvent);
  const relatedProject = useFormBuilderStore((state) => state.relatedData.relatedProject);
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
  }, [formId, initialize]);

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
      relatedProject,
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
      relatedProject,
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