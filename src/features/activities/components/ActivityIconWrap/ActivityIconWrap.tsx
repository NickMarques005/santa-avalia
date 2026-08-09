import clsx from "clsx";
import styles from "./ActivityIconWrap.module.scss";
import { getActivityIconInfo } from "@/features/activities/constants/activity.map.icons";
import type { ActivityIconWrapProps } from "./types";

const ActivityIconWrap = ({
  type,
  size = 36,
  variant = "filled",
  className,
}: ActivityIconWrapProps) => {
  const { icon: Icon, bgClass } = getActivityIconInfo(type);

  return (
    <div
      className={clsx(
        styles.wrap,
        styles[variant],
        variant === "filled" && styles[bgClass],
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Icon size={Math.round(size * 0.5)} className={styles.icon} />
    </div>
  );
};

export default ActivityIconWrap;