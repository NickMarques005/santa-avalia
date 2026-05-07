import React, { ReactNode, useMemo, useCallback } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./TasksStructure.module.scss";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { TasksTabType } from "@/shared/constants/options/tabs/tasks/desktopTasksTab.options";
import TasksHeader from "../TasksHeader";
import TasksTabBar from "../TasksTabBar/TasksTabBar";

export interface TasksStructureProps {
  children?: ReactNode;
}

const pathToTab = (pathname: string): TasksTabType => {
  const base = CompleteDesktopPaths.ACTIVITIES_TASKS;
  const rel = pathname.replace(base, "").replace(/^\//, "").toLowerCase();
  if (rel.startsWith("meus") || rel.startsWith("my")) return "my";
  if (rel.startsWith("eventos") || rel.startsWith("event")) return "event";
  return "overview";
};

const TasksStructure: React.FC<TasksStructureProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentTab = useMemo(
    () => pathToTab(location.pathname),
    [location.pathname],
  );

  const navigateTo = useCallback(
    (tab: TasksTabType) => {
      switch (tab) {
        case "overview":
          return navigate(CompleteDesktopPaths.ACTIVITIES_TASKS);
        case "my":
          return navigate(`${CompleteDesktopPaths.ACTIVITIES_TASKS}/meus`);
        case "event":
          return navigate(`${CompleteDesktopPaths.ACTIVITIES_TASKS}/eventos`);
      }
    },
    [navigate],
  );

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <TasksHeader />
        <div className={baseStyles.contentBox}>
          <div className={styles.tabsRow}>
            <TasksTabBar currentView={currentTab} navigateTo={navigateTo} />
          </div>

          {children ?? <Outlet />}
        </div>
      </div>
    </section>
  );
};

export default TasksStructure;
