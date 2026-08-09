import React from "react";
import {
  desktopTasksTabOptions,
  TasksTabType,
} from "@/features/tasks/constants/desktopTasksTab.options";
import { TasksTabBarProps } from "./types";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";

const TasksTabBar: React.FC<TasksTabBarProps> = ({
  currentView,
  navigateTo,
}) => {
  return (
    <BaseTabsBar<TasksTabType>
      tabs={desktopTasksTabOptions}
      activeTab={currentView}
      onTabChange={navigateTo}
    />
  );
};

export default TasksTabBar;
