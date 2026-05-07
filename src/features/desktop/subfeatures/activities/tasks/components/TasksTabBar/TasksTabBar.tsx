import React from "react";
import {
  desktopTasksTabOptions,
  TasksTabType,
} from "@/shared/constants/options/tabs/tasks/desktopTasksTab.options";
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
