import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./ScreenFrame.module.scss";

export interface ScreenContentProps {
  children: React.ReactNode;
  className?: string;
}

const ScreenContent = forwardRef<HTMLDivElement, ScreenContentProps>(
  ({ children, className }, ref) => (
    <div ref={ref} className={clsx(styles.content, className)}>
      {children}
    </div>
  ),
);

ScreenContent.displayName = "ScreenContent";

export default ScreenContent;