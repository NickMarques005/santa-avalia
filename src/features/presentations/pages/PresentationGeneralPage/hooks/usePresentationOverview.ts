import { useMemo } from "react";
import { getPresentationSetupSteps } from "@/features/presentations/helpers/presentationSetup";
import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";

// Números da visão geral, derivados da apresentação e dos projetos.
export const usePresentationOverview = (presentation: Presentation, projects: PresentationProject[]) => {
  const participants = useMemo(() => presentation.participants ?? [], [presentation.participants]);
  const managerCount = participants.filter((p) => p.canManage || p.user.id === presentation.creatorId).length;
  const linkedFormCount = useMemo(() => new Set(projects.flatMap((p) => p.formIds ?? [])).size, [projects]);
  const projectsWithoutForm = useMemo(() => projects.filter((p) => !p.formIds?.length), [projects]);
  const steps = useMemo(() => getPresentationSetupSteps(presentation, projects), [presentation, projects]);

  return {
    participants,
    managerCount,
    linkedFormCount,
    projectsWithoutForm,
    readyProjectCount: projects.length - projectsWithoutForm.length,
    steps,
    doneStepCount: steps.filter((s) => s.done).length,
  };
};

export type PresentationOverview = ReturnType<typeof usePresentationOverview>;
