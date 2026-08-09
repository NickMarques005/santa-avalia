import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./ScreenFrame.module.scss";

export interface ScreenBackdropProps {
  children: React.ReactNode;
  className?: string;
}

const ScreenBackdrop = forwardRef<HTMLElement, ScreenBackdropProps>(
  ({ children, className }, ref) => (
    <section ref={ref} className={clsx(styles.backdrop, className)}>
      {children}
    </section>
  ),
);

ScreenBackdrop.displayName = "ScreenBackdrop";

export default ScreenBackdrop;
