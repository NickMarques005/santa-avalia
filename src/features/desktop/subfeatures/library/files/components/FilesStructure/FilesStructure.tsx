import React, { ReactNode, useMemo, useCallback } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./FilesStructure.module.scss";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { FilesTabType } from "@/shared/constants/options/tabs/archives/desktopFilesTab.options";
import FilesTabBar from "../FilesTabBar";
import FilesHeader from "../FilesHeader";

export interface FilesStructureProps {
  children?: ReactNode;
}

const pathToTab = (pathname: string): FilesTabType => {
  const base = CompleteDesktopPaths.LIBRARY_FILES;
  const rel = pathname.replace(base, "").replace(/^\//, "").toLowerCase();
  if (rel.startsWith("meus") || rel.startsWith("my")) return "my";
  if (rel.startsWith("eventos") || rel.startsWith("event")) return "event";
  if (rel.startsWith("repositorio") || rel.startsWith("repository"))
    return "repository";
  return "overview";
};

const FilesStructure: React.FC<FilesStructureProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentTab = useMemo(
    () => pathToTab(location.pathname),
    [location.pathname],
  );

  const navigateTo = useCallback(
    (tab: FilesTabType) => {
      switch (tab) {
        case "overview":
          return navigate(CompleteDesktopPaths.LIBRARY_FILES);
        case "my":
          return navigate(`${CompleteDesktopPaths.LIBRARY_FILES}/meus`);
        case "event":
          return navigate(`${CompleteDesktopPaths.LIBRARY_FILES}/eventos`);
        case "repository":
          return navigate(`${CompleteDesktopPaths.LIBRARY_FILES}/repositorio`);
      }
    },
    [navigate],
  );

  return (
    <ScreenFrame header={<FilesHeader />}>
      <div className={styles.tabsRow}>
        <FilesTabBar currentView={currentTab} navigateTo={navigateTo} />
      </div>
      {children ?? <Outlet />}
    </ScreenFrame>
  );
};

export default FilesStructure;