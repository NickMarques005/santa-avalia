import React, { useEffect, useMemo } from "react";
import BaseViewNavigation from "@/shared/components/navigation/BaseViewNavigation";
import { useInternalNavigation } from "@/app/contexts/navigation/InternalNavigationContext/useInternalNavigation";
import ExportRecentFormsView from "./ExportRecentFormsView";
import ExportEventFormsView from "./ExportEventFormsView";
import { FormSelectionTabType } from "@/features/form-builder/constants/importQuestionTab.options";

interface ExportSelectionViewNavigationProps {
  activeTab: FormSelectionTabType;
  previousTab: FormSelectionTabType | null;
  navAnimation?: "wait" | "sync" | "popLayout";
}

const tabToComponent = (tab: FormSelectionTabType): React.ReactElement | null => {
  switch (tab) {
    case "recent":
      return <ExportRecentFormsView />;
    case "events":
      return <ExportEventFormsView />;
    default:
      return null;
  }
};

const ExportSelectionViewNavigation: React.FC<ExportSelectionViewNavigationProps> = ({
  activeTab,
  previousTab = null,
  navAnimation = "wait",
}) => {
  const { navigateTo, currentView } = useInternalNavigation<FormSelectionTabType>();

  useEffect(() => {
    if (currentView !== activeTab) {
      navigateTo(activeTab);
    }
  }, [activeTab, currentView, navigateTo]);

  const isNavigatingForward = useMemo(() => {
    if (!previousTab) return true;
    const tabOrder: FormSelectionTabType[] = ["recent", "events"];
    return tabOrder.indexOf(activeTab) >= tabOrder.indexOf(previousTab);
  }, [activeTab, previousTab]);

  return (
    <BaseViewNavigation
      currentView={activeTab}
      renderView={tabToComponent}
      isNavigatingForward={isNavigatingForward}
      navAnimation={navAnimation}
      animationPreset="slide"
      showBackBar={false}
    />
  );
};

export default ExportSelectionViewNavigation;
