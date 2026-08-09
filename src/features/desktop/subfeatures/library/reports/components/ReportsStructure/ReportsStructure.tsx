import React from "react";
import { Outlet } from "react-router-dom";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ReportsHeader from "../ReportsHeader";
import { ReportsStructureProps } from "./types";

const ReportsStructure: React.FC<ReportsStructureProps> = ({ children }) => {
  return (
    <ScreenFrame header={<ReportsHeader />}>
      {children ?? <Outlet />}
    </ScreenFrame>
  );
};

export default ReportsStructure;
