// src/features/form-builder/hooks/useFormInfoPopovers.ts
import { useMemo } from "react";
import { FormStatus } from "@/shared/types/features/form/form.types";
import { CompactCollaborator } from "@/shared/types/user/user.types";
import { useFormPopovers } from "../../contexts/FormPopoversContext";
import { useCurrentBuildForm } from "../../contexts/CurrentBuildFormContext";

interface FormPopoverData {
  type: "single" | "event";
  formImage?: string;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  questionsCount: number;
  responsesCount: number;
  status: FormStatus;
  eventName?: string;
  eventDate?: string;
  eventImage?: string;
  eventLocation?: string;
  projectName?: string;
  projectImage?: string;
  activeCollaborators?: CompactCollaborator[];
}

export const useFormInfoPopovers = () => {
  const { singleFormPopover, eventFormPopover } = useFormPopovers();
  const { currentForm, relatedEvent, relatedProject, activeCollaborators, isLoading } =
    useCurrentBuildForm();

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
        eventName: relatedEvent?.name,
        eventDate: relatedEvent?.period?.startDate,
        eventImage: relatedEvent?.image?.url,
        eventLocation: relatedEvent?.location?.name,
        projectName: relatedProject?.name,
        projectImage: relatedProject?.image?.url,
        activeCollaborators: activeCollaborators ?? [],
      };
    }

    return baseData;
  }, [currentForm, relatedEvent, relatedProject, activeCollaborators, questionsCount, responsesCount]);

  return {
    singleFormPopover,
    eventFormPopover,
    formData,
    isLoading,
  };
};
