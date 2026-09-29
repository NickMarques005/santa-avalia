import React from "react";
import {
  editEventInfoTabOptions,
  EditEventInfoTabType,
} from "../../constants/editEventInfoTab.options";
import { EventInfoTabBarProps } from "./types";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";

const EventInfoTabBar: React.FC<EventInfoTabBarProps> = ({
  activeTab,
  onTabChange,
  className,
}) => {
  return (
    <div className={className}>
      <HorizontalScrollSlider>
        <BaseTabsBar<EditEventInfoTabType>
          tabs={editEventInfoTabOptions}
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
      </HorizontalScrollSlider>
    </div>
  );
};

export default EventInfoTabBar;
