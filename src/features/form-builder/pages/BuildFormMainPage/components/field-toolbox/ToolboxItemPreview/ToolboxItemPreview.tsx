// ToolboxItemPreview.tsx
import React from "react";
import clsx from "clsx";
import styles from "./ToolboxItemPreview.module.scss";
import { ToolboxItemPreviewProps } from "./types";
import { TbGripVertical, TbSquare } from "react-icons/tb";

const ToolboxItemPreview: React.FC<ToolboxItemPreviewProps> = ({
  label,
  icon: Icon,
  themeColor,
}) => {
  return (
    <div className={themeColor && `theme-${themeColor}`}>
      <div
        className={clsx(
          styles.preview,
          "theme-preview-bg",
          "theme-preview-border",
          "theme-preview-text",
        )}
        role="button"
        aria-label={`Preview: ${label}`}
        tabIndex={0}
      >
        <div
          className={clsx(
            styles.iconWrap,
            "theme-preview-icon-bg",
            "theme-preview-icon-color",
          )}
          aria-hidden
        >
          {Icon ? (
            <Icon size={20} color="currentColor" />
          ) : (
            <TbSquare size={20} color="currentColor" />
          )}
        </div>

        <div className={styles.label}>{label}</div>

        <div
          className={clsx(styles.dragIcon, "theme-preview-drag-icon")}
          aria-hidden
        >
          <TbGripVertical size={16} color="currentColor" />
        </div>
      </div>
    </div>
  );
};

export default ToolboxItemPreview;
