import clsx from "clsx";
import styles from "./MyActivityTypeFilterCards.module.scss";
import { ActivityEntityType } from "@/features/activities/types/activity.types";
import ActivityIconWrap from "@/features/activities/components/ActivityIconWrap";
import { LuLayers } from "react-icons/lu";
import { getActivityEntityTypeLabel } from "@/features/activities/constants/activityEntityType.config";
import { getActivityIconInfo } from "@/features/activities/constants/activity.map.icons";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";

interface MyActivityTypeFilterCardsProps {
  counts: Record<string, number>;
  total: number;
  selected: ActivityEntityType | "all";
  onSelect: (value: ActivityEntityType | "all") => void;
}

const ORDER: ActivityEntityType[] = [
  "event-info",
  "form",
  "form-builder",
  "project",
  "evaluation",
  "resource",
  "report",
  "manage-user",
  "task",
  "user",
  "system",
  "notification",
  "event-settings",
  "default",
];

const ALL_COLOR = "#dc2626";

const MyActivityTypeFilterCards: React.FC<MyActivityTypeFilterCardsProps> = ({
  counts,
  total,
  selected,
  onSelect,
}) => {
  const visibleTypes = ORDER.filter((t) => (counts[t] ?? 0) > 0);
  const isAllActive = selected === "all";

  return (
    <HorizontalScrollSlider>
      <div className={styles.row}>
        <button
          type="button"
          className={clsx(styles.card, isAllActive && styles.cardActive)}
          style={
            isAllActive
              ? ({ "--card-color": ALL_COLOR } as React.CSSProperties)
              : undefined
          }
          onClick={() => onSelect("all")}
        >
          <div className={styles.textBlock}>
            <h3 className={styles.label}>Todas</h3>
            <h4 className={styles.count}>{total}</h4>
          </div>

          <div
            className={clsx(
              styles.iconWrap,
              isAllActive && styles.iconWrapActive,
            )}
            style={{ background: ALL_COLOR }}
          >
            <LuLayers size={18} color="#fff" />
          </div>
        </button>

        {visibleTypes.map((type) => {
          const isActive = selected === type;
          const { color } = getActivityIconInfo(type);

          return (
            <button
              type="button"
              key={type}
              className={clsx(styles.card, isActive && styles.cardActive)}
              style={
                isActive
                  ? ({ "--card-color": color } as React.CSSProperties)
                  : undefined
              }
              onClick={() => onSelect(type)}
            >
              <div className={styles.textBlock}>
                <h3 className={styles.label}>
                  {getActivityEntityTypeLabel(type)}
                </h3>
                <h4 className={styles.count}>{counts[type]}</h4>
              </div>

              <ActivityIconWrap type={type} size={38} variant={isActive ? "filled" : "outline"} />
            </button>
          );
        })}
      </div>
    </HorizontalScrollSlider>
  );
};

export default MyActivityTypeFilterCards;
