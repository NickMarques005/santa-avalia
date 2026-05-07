import React from "react";
import clsx from "clsx";
import styles from "../RubricLevelItem/RubricLevelItem.module.scss";
import { RubricLevelDragOverlayProps } from "./types";
import { LuGripVertical } from "react-icons/lu";
import { TbHash } from "react-icons/tb";

const RubricLevelDragOverlay: React.FC<RubricLevelDragOverlayProps> = ({
  level,
  index,
  themeColor = "blue",
}) => {
  return (
    <div
      className={clsx(
        styles.levelItem,
        styles.dragOverlay,
        themeColor && `theme-${themeColor}`,
      )}
    >
      <div
        className={clsx(
          styles.dragHandleHeader,
          "theme-drag-handle",
          "selected",
        )}
      >
        <div className={styles.levelHeaderContainer}>
          <div className={styles.levelTitleContainer}>
            <LuGripVertical size={22} color="currentColor" />
            <div className={clsx(styles.levelBadge)}>
              <TbHash size={14} color="currentColor" />
              <span className={styles.levelNumber}>Nível {index + 1}</span>
            </div>
          </div>

          <div className={styles.levelLabelBadge}>
            <span>{level.label || "Nível sem título"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RubricLevelDragOverlay;
