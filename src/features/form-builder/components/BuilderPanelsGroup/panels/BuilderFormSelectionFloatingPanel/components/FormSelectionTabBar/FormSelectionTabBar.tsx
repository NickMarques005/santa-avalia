import React from "react";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import { FormSelectionTabBarProps } from "./types";
import {
  formSelectionTabOptions,
  FormSelectionTabType,
} from "@/shared/constants/options/tabs/form-builder/importQuestionTab.options";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";

const FormSelectionTabBar: React.FC<FormSelectionTabBarProps> = ({
  activeTab,
  onTabChange,
  className,
}) => {
  return (
    <div
      className={className}
      style={{
        overflow: "hidden",
      }}
    >
      <HorizontalScrollSlider>
        <BaseTabsBar<FormSelectionTabType>
          tabs={formSelectionTabOptions}
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
      </HorizontalScrollSlider>
    </div>
  );
};

export default FormSelectionTabBar;
