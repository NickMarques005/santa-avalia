// src/features/form-builder/hooks/useFormInfoPopovers.ts
import { useMemo } from "react";
import { FormStatus, FormType } from "@/features/form/types/form.types";
import { useFormPopovers } from "../../contexts/FormPopoversContext";
import { useCurrentBuildForm } from "../../contexts/CurrentBuildFormContext";
import { useFormBuilderYjs } from "../../contexts/FormBuilderYjsContext";
import type { CollaborationActor } from "@/shared/types/collaboration/collaboration.types";

export interface FormPopoverProjectItem {
  id: string;
  name: string;
  avatarUrl: string | null;
}

interface FormPopoverData {
  type: FormType;
  formId: string;
  formImage?: string;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  questionsCount: number;
  responsesCount: number;
  status: FormStatus;
  eventId?: string;
  eventName?: string;
  eventDate?: string;
  eventImage?: string;
  eventLocation?: string;
  projects?: FormPopoverProjectItem[];
  activeActors?: CollaborationActor[];
}

export const useFormInfoPopovers = () => {
  const { singleFormPopover, eventFormPopover, editFormInfoPanel } = useFormPopovers();
  const { currentForm, relatedEvent, isLoading } = useCurrentBuildForm();
  const { activeActors } = useFormBuilderYjs();

  // Calcula a quantidade de itens na seção
  const questionsCount = useMemo(() => {
    if (!currentForm) return 0;
    const sections = currentForm.sections ?? [];
    return sections.reduce((total, section) => total + (section.content.length ?? 0), 0);
  }, [currentForm]);

  const responsesCount = 0;

  const formData = useMemo<FormPopoverData | null>(() => {
    if (!currentForm) return null;

    // Garante string em updatedAt (fallback para createdAt ou string vazia)
    const updatedAtStr = currentForm.updatedAt ?? currentForm.createdAt ?? "";

    const baseData: FormPopoverData = {
      type: currentForm.type,
      formId: currentForm.id,
      formImage: (currentForm)?.formSnapshotUrl ?? undefined, // adapta se seu formData tem image.url
      title: currentForm.title,
      description: currentForm.description,
      createdAt: currentForm.createdAt ?? "",
      updatedAt: updatedAtStr,
      questionsCount,
      responsesCount,
      status: currentForm.status,
    };

    if (currentForm.type === "event") {
      return {
        ...baseData,
        eventId: currentForm.eventId,
        eventName: relatedEvent?.name,
        eventDate: relatedEvent?.period?.startDate,
        eventImage: relatedEvent?.image?.url,
        eventLocation: relatedEvent?.location?.name,
        projects: currentForm.projects ?? [],
        activeActors,
      };
    }

    return baseData;
  }, [currentForm, relatedEvent, activeActors, questionsCount, responsesCount]);

  return {
    singleFormPopover,
    eventFormPopover,
    editFormInfoPanel,
    formData,
    isLoading,
  };
};
