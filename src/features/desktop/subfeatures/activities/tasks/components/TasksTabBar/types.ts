import { TasksTabType } from "@/features/tasks/constants/desktopTasksTab.options";

export interface TasksTabBarProps {
  currentView: TasksTabType;
  navigateTo: (view: TasksTabType) => void;
}