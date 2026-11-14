import { useState } from "react";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { presentationPath, type PresentationTab } from "@/features/presentations/constants/presentationPaths";
import type { PresentationSetupStepId } from "@/features/presentations/helpers/presentationSetup";
import type { PresentationProject } from "@/features/presentations/types/presentation.types";

interface UsePresentationGeneralActionsParams {
  presentationId: string;
  projects: PresentationProject[];
  projectsWithoutForm: PresentationProject[];
  openEditInfo: () => void;
}

// Atalhos da visão geral: painéis de projeto/formulário, troca de aba e a ação de cada etapa do preparo.
export const usePresentationGeneralActions = ({
  presentationId,
  projects,
  projectsWithoutForm,
  openEditInfo,
}: UsePresentationGeneralActionsParams) => {
  const { navigateTo } = useNavigationHelper();
  const [isProjectPanelOpen, setProjectPanelOpen] = useState(false);
  const [linkTargets, setLinkTargets] = useState<PresentationProject[] | null>(null);

  const goTo = (tab: PresentationTab) => navigateTo(presentationPath(presentationId, tab));
  // Vincular abre nos projetos que ainda não têm formulário; se todos têm, em todos.
  const openLinkForms = () => setLinkTargets(projectsWithoutForm.length ? projectsWithoutForm : projects);

  const runStep = (id: PresentationSetupStepId) => {
    if (id === "projects") setProjectPanelOpen(true);
    else if (id === "forms") openLinkForms();
    else if (id === "evaluators") goTo("recursos");
    else openEditInfo();
  };

  return {
    isProjectPanelOpen,
    openProjectPanel: () => setProjectPanelOpen(true),
    closeProjectPanel: () => setProjectPanelOpen(false),
    linkTargets,
    openLinkForms,
    closeLinkForms: () => setLinkTargets(null),
    goToResources: () => goTo("recursos"),
    runStep,
  };
};
