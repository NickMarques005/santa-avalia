import React, { useState } from "react";
import clsx from "clsx";
import styles from "./MiniPreviewContainer.module.scss";
import { MiniPreviewContainerProps } from "./types";
import { LuChevronDown, LuEye, LuEyeClosed } from "react-icons/lu";

const MiniPreviewContainer: React.FC<MiniPreviewContainerProps> = ({
  children,
  defaultExpanded = true,
  title = "Visualização",
  icon = LuEye,
  iconCollapsed = LuEyeClosed,
  className,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const Icon = isExpanded ? icon : iconCollapsed;
  return (
    <div className={clsx(styles.previewContainer, className)}>
      <button
        type="button"
        className={styles.previewHeader}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className={styles.headerLeft}>
          {Icon && <Icon size={16} color="currentColor" />}
          <span className={styles.headerTitle}>{title}</span>
        </div>
        <LuChevronDown
          size={16}
          color="#666"
          className={clsx(styles.chevron, isExpanded && styles.chevronExpanded)}
        />
      </button>

      {isExpanded && <div className={styles.previewContent}>{children}</div>}
    </div>
  );
};

export default MiniPreviewContainer;
