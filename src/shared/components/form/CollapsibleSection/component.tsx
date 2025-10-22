import React, { useState } from "react";
import styles from "./CollapsibleSection.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { CollapsibleSectionProps } from "./types";

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  description,
  icon,
  iconSize = 18,
  defaultExpanded = true,
  children,
  smallContent,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerWrapper}>
        <button
          className={styles.headerButton}
          onClick={toggleExpanded}
          aria-expanded={isExpanded}
        >
          <div className={styles.headerLeft}>
            {icon && (
              <BaseIcon
                name={icon}
                size={iconSize}
                color="#666"
              />
            )}
            <div className={styles.headerText}>
              <h3 className={styles.title}>{title}</h3>
              {description && (
                <p className={styles.description}>{description}</p>
              )}
            </div>
          </div>
          <BaseIcon
            name={isExpanded ? "FaChevronUp" : "FaChevronDown"}
            size={16}
            color="#64748b"
          />
        </button>
        {smallContent && (
          <div className={styles.smallContent}>{smallContent}</div>
        )}
      </div>

      {isExpanded && (
        <div className={styles.content}>
          {children}
        </div>
      )}
    </div>
  );
};

export default CollapsibleSection;