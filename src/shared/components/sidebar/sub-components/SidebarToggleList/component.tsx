import React from "react";
import clsx from "clsx";
import { motion, MotionProps } from "framer-motion";
import styles from "./SidebarToggleList.module.scss";
import { SidebarToggleListProps } from "./types";

type Props = SidebarToggleListProps & MotionProps;

const SidebarToggleList: React.FC<Props> = ({
  collapsed = false,
  children,
  className = "",
  style,
  role = "toolbar",
  ...motionProps
}) => {
  return (
    <motion.div
      role={role}
      aria-label={motionProps["aria-label"] ?? "Controles do sidebar"}
      className={clsx(styles.toggleList, collapsed && styles.collapsed, className)}
      style={style}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
};

export default SidebarToggleList;