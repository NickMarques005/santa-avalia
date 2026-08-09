import clsx from "clsx";
import styles from "./TimelineDot.module.scss";
import type { CSSProperties } from "react";
import type { TimelineDotProps } from "./types";

const toneClass: Record<string, string> = {
  neutral: "",
  warning: styles.toneWarning,
  critical: styles.toneCritical,
  info: styles.toneInfo,
};

const TimelineDot = ({
  children,
  tone = "neutral",
  size = 36,
  showLineBefore = true,
  showLineAfter = true,
  align = "center",
  offsetTop,
  className,
}: TimelineDotProps) => {
  const resolvedOffsetTop =
    typeof offsetTop === "number" ? `${offsetTop}px` : offsetTop;

  return (
    <div
      className={clsx(styles.track, styles[`align-${align}`], className)}
      style={
        {
          "--dot-size": `${size}px`,
          ...(align === "start" && resolvedOffsetTop
            ? { "--dot-offset-top": resolvedOffsetTop }
            : {}),
        } as CSSProperties
      }
    >
      {showLineBefore && <span className={styles.lineBefore} />}

      <div className={clsx(styles.dot, toneClass[tone])}>
        {children ?? <span className={styles.plainDot} />}
      </div>

      {showLineAfter && <span className={styles.lineAfter} />}
    </div>
  );
};

export default TimelineDot;
