import React from "react";
import { Outlet } from "react-router-dom";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import MyActivitiesHeader from "../MyActivitiesHeader";
import { MyActivitiesStructureProps } from "./types";

const MyActivitiesStructure: React.FC<MyActivitiesStructureProps> = ({ children }) => {
  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <MyActivitiesHeader />
        <div className={baseStyles.contentBox}>
          {children ?? <Outlet />}
        </div>
      </div>
    </section>
  );
};

export default MyActivitiesStructure;