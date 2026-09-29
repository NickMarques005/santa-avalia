import React, { useEffect, useMemo } from "react";
import {
  editEventInfoTabOptions,
  EditEventInfoTabType,
} from "../../constants/editEventInfoTab.options";
import EditBasicInfoView from "./EditBasicInfoView";
import EditPeriodView from "./EditPeriodView";
import EditLocationView from "./EditLocationView";
import BaseViewNavigation from "@/shared/components/navigation/BaseViewNavigation";
import { useInternalNavigation } from "@/app/contexts/navigation/InternalNavigationContext/useInternalNavigation";

export type EventInfoViewNavigationProps = {
  activeTab: EditEventInfoTabType;
  previousTab?: EditEventInfoTabType | null;
};

const defaultTabToComponent = (
  tab: EditEventInfoTabType,
): React.ReactElement | null => {
  switch (tab) {
    case "basic":
      return <EditBasicInfoView />;
    case "period":
      return <EditPeriodView />;
    case "location":
      return <EditLocationView />;
    default:
      return null;
  }
};

const EventInfoViewNavigation: React.FC<EventInfoViewNavigationProps> = ({
  activeTab,
  previousTab = null,
}) => {
  const { navigateTo, currentView } = useInternalNavigation<EditEventInfoTabType>();

  useEffect(() => {
    if (currentView !== activeTab) {
      navigateTo(activeTab);
    }
  }, [activeTab, currentView, navigateTo]);

  const currentIndex = useMemo(
    () => editEventInfoTabOptions.findIndex((t) => t.value === activeTab),
    [activeTab],
  );

  const prevIndex = useMemo(
    () =>
      previousTab
        ? editEventInfoTabOptions.findIndex((t) => t.value === previousTab)
        : -1,
    [previousTab],
  );

  const isNavigatingForward = prevIndex === -1 ? true : currentIndex >= prevIndex;

  return (
    <BaseViewNavigation
      currentView={activeTab}
      renderView={defaultTabToComponent}
      isNavigatingForward={isNavigatingForward}
      navAnimation="wait"
      animationPreset="slide"
      showBackBar={false}
    />
  );
};

export default EventInfoViewNavigation;
