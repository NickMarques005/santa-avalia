import React from "react";
import { Outlet, useMatch } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ReportsHeader from "../ReportsHeader";
import { ReportsStructureProps } from "./types";

const ReportsStructure: React.FC<ReportsStructureProps> = ({ children }) => {
  // A página de criação tem o próprio cabeçalho (hero).
  const isCreatePage = Boolean(useMatch(CompleteDesktopPaths.LIBRARY_REPORTS_CREATE));

  return (
    <ScreenFrame header={isCreatePage ? undefined : <ReportsHeader />}>
      {children ?? <Outlet />}
    </ScreenFrame>
  );
};

export default ReportsStructure;
