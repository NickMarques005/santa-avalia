import React from "react";
import BaseViewNavigation from "@/shared/components/navigation/BaseViewNavigation";
import { SettingsViewType } from "../../../../../types/edit/settings.view.types";
import { SettingsViewNavigationProps } from "./types";

const SettingsViewNavigation: React.FC<SettingsViewNavigationProps> = ({
  currentView,
  isNavigatingForward,
  renderView,
  showBackBar,
}) => {
  return (
    <BaseViewNavigation<SettingsViewType>
      currentView={currentView}
      renderView={renderView}
      isNavigatingForward={isNavigatingForward}
      navAnimation="wait"
      animationPreset="fade"
      showBackBar={showBackBar}
      backLabel={undefined}
      enableOverflowHidden={false}
      useAbsolutePositioning={false}
    />
  );
};

export default SettingsViewNavigation;
