import { useState } from "react";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { presentationPath, type PresentationTab } from "@/features/presentations/constants/presentationPaths";
import type { PresentationSetupStepId } from "@/features/presentations/helpers/presentationSetup";
import type { PresentationProject } from "@/features/presentations/types/presentation.types";
import type { LinkPresentationFormScope } from "@/features/presentations/components/LinkPresentationFormFloatingPanel/types";

interface UsePresentationGeneralActionsParams {
  presentationId: string;
  projectsWithoutForm: PresentationProject[];
  openEditInfo: () => void;
}

// Atalhos da visão geral: painéis de projeto/formulário, troca de aba e a ação de cada etapa do preparo.
export const usePresentationGeneralActions = ({
  presentationId,
  projectsWithoutForm,
  openEditInfo,
}: UsePresentationGeneralActionsParams) => {
  const { navigateTo } = useNavigationHelper();
  const [isProjectPanelOpen, setProjectPanelOpen] = useState(false);
  const [linkScope, setLinkScope] = useState<LinkPresentationFormScope | null>(null);

  const goTo = (tab: PresentationTab) => navigateTo(presentationPath(presentationId, tab));
  // Vincular já deixa marcados os projetos que ainda não têm formulário.
  const openLinkForms = () =>
    setLinkScope({ mode: "global", preselectedProjectIds: projectsWithoutForm.map((p) => p.id) });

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
    linkScope,
    openLinkForms,
    closeLinkForms: () => setLinkScope(null),
    goToResources: () => goTo("recursos"),
    runStep,
  };
};
