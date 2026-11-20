import React, { useEffect, useMemo } from "react";
import BaseViewNavigation from "@/shared/components/navigation/BaseViewNavigation";
import { useInternalNavigation } from "@/app/contexts/navigation/InternalNavigationContext/useInternalNavigation";
import RecentFormsView from "./RecentFormsView";
import EventFormsView from "./EventFormsView";
import GoogleFormsView from "./GoogleFormsView";
import TemplateFormsView from "./TemplateFormsView";
import { FormSelectionTabType } from "@/features/form-builder/constants/importQuestionTab.options";

interface FormSelectionViewNavigationProps {
  activeTab: FormSelectionTabType;
  previousTab: FormSelectionTabType | null;
  navAnimation?: "wait" | "sync" | "popLayout";
}

const defaultTabToComponent = (
  tab: FormSelectionTabType,
): React.ReactElement | null => {
  switch (tab) {
    case "recent":
      return <RecentFormsView />;
    case "events":
      return <EventFormsView />;
    case "templates":
      return <TemplateFormsView />;
    case "google":
      return <GoogleFormsView />;
    default:
      return null;
  }
};

const FormSelectionViewNavigation: React.FC<
  FormSelectionViewNavigationProps
> = ({ activeTab, previousTab = null, navAnimation = "wait" }) => {
  const { navigateTo, currentView } =
    useInternalNavigation<FormSelectionTabType>();

  // Sincroniza o provider com a tab ativa
  useEffect(() => {
    if (currentView !== activeTab) {
      navigateTo(activeTab);
    }
  }, [activeTab, currentView, navigateTo]);

  const isNavigatingForward = useMemo(() => {
    if (!previousTab) return true;

    const tabOrder: FormSelectionTabType[] = ["recent", "events", "templates", "google"];
    const currentIndex = tabOrder.indexOf(activeTab);
    const prevIndex = tabOrder.indexOf(previousTab);

    return currentIndex >= prevIndex;
  }, [activeTab, previousTab]);

  const renderView = (
    view: FormSelectionTabType,
  ): React.ReactElement | null => {
    return defaultTabToComponent(view);
  };

  return (
    <BaseViewNavigation
      currentView={activeTab}
      renderView={renderView}
      isNavigatingForward={isNavigatingForward}
      navAnimation={navAnimation}
      animationPreset="slide"
      showBackBar={false}
    />
  );
};

export default FormSelectionViewNavigation;
