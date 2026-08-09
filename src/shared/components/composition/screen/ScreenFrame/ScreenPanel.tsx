import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./ScreenFrame.module.scss";

export interface ScreenPanelProps {
  children: React.ReactNode;
  className?: string;
}

const ScreenPanel = forwardRef<HTMLDivElement, ScreenPanelProps>(
  ({ children, className }, ref) => (
    <div ref={ref} className={clsx(styles.panel, className)}>
      {children}
    </div>
  ),
);

ScreenPanel.displayName = "ScreenPanel";

export default ScreenPanel;
