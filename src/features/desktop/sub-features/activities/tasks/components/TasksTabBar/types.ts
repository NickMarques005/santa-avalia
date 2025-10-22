import { TasksTabType } from "@/shared/constants/options/tabs/tasks/desktopTasksTab.options";

export interface TasksTabBarProps {
  currentView: TasksTabType;
  navigateTo: (view: TasksTabType) => void;
}