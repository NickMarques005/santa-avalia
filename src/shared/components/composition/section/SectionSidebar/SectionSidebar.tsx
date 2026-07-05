import React from "react";
import clsx from "clsx";
import styles from "./SectionSidebar.module.scss";

interface SectionSidebarProps {
  children: React.ReactNode;
  className?: string;
  gap?: "sm" | "md" | "lg";
  stickyTop?: string;
  sticky?: boolean;
}

const SectionSidebar: React.FC<SectionSidebarProps> = ({
  children,
  className,
  gap = "md",
  stickyTop = "1rem",
  sticky = true,
}) => {
  return (
    <aside
      className={clsx(
        styles.sidebar,
        styles[`gap-${gap}`],
        sticky && styles.sticky,
        className,
      )}
      style={sticky ? { top: stickyTop } : undefined}
    >
      {children}
    </aside>
  );
};

export default SectionSidebar;
