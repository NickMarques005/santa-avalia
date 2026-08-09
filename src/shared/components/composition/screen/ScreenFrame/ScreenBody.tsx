import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./ScreenFrame.module.scss";

export interface ScreenBodyProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "custom"; // "custom" = sem gap/flex, só padding
}

const ScreenBody = forwardRef<HTMLDivElement, ScreenBodyProps>(
  ({ children, className, variant = "default" }, ref) => (
    <div
      ref={ref}
      className={clsx(
        variant === "custom" ? styles.bodyCustom : styles.body,
        className,
      )}
    >
      {children}
    </div>
  ),
);

ScreenBody.displayName = "ScreenBody";

export default ScreenBody;
