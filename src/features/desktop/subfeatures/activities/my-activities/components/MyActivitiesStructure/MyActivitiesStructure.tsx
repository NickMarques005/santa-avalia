import React from "react";
import { Outlet } from "react-router-dom";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import MyActivitiesHeader from "../MyActivitiesHeader";
import { MyActivitiesStructureProps } from "./types";

const MyActivitiesStructure: React.FC<MyActivitiesStructureProps> = ({
  children,
}) => {
  return (
    <ScreenFrame header={<MyActivitiesHeader />}>
      {children ?? <Outlet />}
    </ScreenFrame>
  );
};

export default MyActivitiesStructure;
