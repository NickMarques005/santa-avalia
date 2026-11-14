import clsx from "clsx";
import BaseLoader from "../BaseLoader";
import styles from "./LoadingState.module.scss";
import type { LoadingStateProps } from "./types";

const RING_SIZE = { sm: 44, md: 60 } as const;

export default function LoadingState({
  title,
  description,
  icon,
  color = "#483ed6",
  size = "md",
  className,
}: LoadingStateProps) {
  const ring = RING_SIZE[size];

  return (
    <div
      role="status"
      aria-live="polite"
      className={clsx(styles.loadingState, styles[size], className)}
      style={{ "--accent": color, "--ring": `${ring}px` } as React.CSSProperties}
    >
      <div className={styles.visual} aria-hidden>
        <span className={styles.track} />
        <BaseLoader size={ring} color={color} className={styles.spinner} />
        {icon && <span className={styles.icon}>{icon}</span>}
      </div>

      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </div>
  );
}
