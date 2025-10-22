import React from "react";
import { Outlet } from "react-router-dom";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";

import ReportsHeader from "../ReportsHeader";
import { ReportsStructureProps } from "./types";

const ReportsStructure: React.FC<ReportsStructureProps> = ({ children }) => {
  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <ReportsHeader />
        <div className={baseStyles.contentBox}>
          {children ?? <Outlet />}
        </div>
      </div>
    </section>
  );
};

export default ReportsStructure;