import React from "react";
import {
  desktopTasksTabOptions,
  TasksTabType,
} from "@/features/tasks/constants/desktopTasksTab.options";
import { TasksTabBarProps } from "./types";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";

const TasksTabBar: React.FC<TasksTabBarProps> = ({
  currentView,
  navigateTo,
}) => {
  return (
    <HorizontalScrollSlider>
      <BaseTabsBar<TasksTabType>
        tabs={desktopTasksTabOptions}
        activeTab={currentView}
        onTabChange={navigateTo}
      />
    </HorizontalScrollSlider>
  );
};

export default TasksTabBar;
