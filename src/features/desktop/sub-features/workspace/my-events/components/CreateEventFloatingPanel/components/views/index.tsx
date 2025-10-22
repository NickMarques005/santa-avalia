import { createEventTabOptions, CreateEventTabType } from "@/shared/constants/options/tabs/event/createEventTab.options";
import React, { useEffect, useMemo } from "react";
import GeneralEventView from "./GeneralEventView";
import ProjectsEventView from "./ProjectsEventView";
import DisciplinesEventView from "./DisciplinesEventView";
import MembersEventView from "./MembersEventView";
import SettingsEventView from "./SettingsEventView";
import BaseViewNavigation from "@/shared/components/navigation/BaseViewNavigation";
import { useInternalNavigation } from "@/app/contexts/navigation/InternalNavigationContext/useInternalNavigation";

export type CreateEventViewNavigationProps = {
  activeTab: CreateEventTabType;
  previousTab?: CreateEventTabType | null;
  renderOverride?: (tab: CreateEventTabType) => React.ReactElement | null;
  navAnimation?: "wait" | "sync" | "popLayout";
};

const defaultTabToComponent = (tab: CreateEventTabType): React.ReactElement | null => {
  switch (tab) {
    case "general":
      return <GeneralEventView />;
    case "projects":
      return <ProjectsEventView />;
    case "disciplines":
      return <DisciplinesEventView />;
    case "members":
      return <MembersEventView />;
    case "settings":
      return <SettingsEventView />;
    default:
      return null;
  }
};

const CreateEventViewNavigation: React.FC<CreateEventViewNavigationProps> = ({
  activeTab,
  previousTab = null,
  renderOverride,
  navAnimation = "wait",
}) => {
  const { navigateTo, currentView } = useInternalNavigation<CreateEventTabType>();

  // Sincroniza o provider com a tab ativa
  useEffect(() => {
    if (currentView !== activeTab) {
      navigateTo(activeTab);
    }
  }, [activeTab, currentView, navigateTo]);

  const currentIndex = useMemo(
    () => createEventTabOptions.findIndex((t) => t.value === activeTab),
    [activeTab]
  );

  const prevIndex = useMemo(
    () => (previousTab ? createEventTabOptions.findIndex((t) => t.value === previousTab) : -1),
    [previousTab]
  );

  const isNavigatingForward = prevIndex === -1 ? true : currentIndex >= prevIndex;

  const renderView = (view: CreateEventTabType): React.ReactElement | null => {
    if (renderOverride) return renderOverride(view);
    return defaultTabToComponent(view);
  };

  return (
    <BaseViewNavigation
      currentView={activeTab}
      renderView={renderView}
      isNavigatingForward={isNavigatingForward}
      navAnimation={navAnimation}
      animationPreset={"slide"}
      showBackBar={false}
    />
  );
};

export default CreateEventViewNavigation;