import React from "react";
import styles from "../ResourceItem.module.scss";
import {
  FaFolderOpen,
  FaCircleCheck,
  FaCircleXmark,
  FaCloudArrowUp,
  FaFolder,
  FaPenToSquare,
} from "react-icons/fa6";
import { ResourceProjectItemProps } from "./types";

const getStatusVisual = (status?: string) => {
  switch (status) {
    case "evaluated":
      return {
        icon: FaCircleCheck,
        bg: "linear-gradient(135deg,#dff7e8,#bff0d0)",
        iconColor: "#065f46",
      };
    case "submitted":
      return {
        icon: FaCloudArrowUp,
        bg: "linear-gradient(135deg,#e6f2ff,#cfe6ff)",
        iconColor: "#0f62a8",
      };
    case "draft":
      return {
        icon: FaPenToSquare,
        bg: "linear-gradient(135deg,#f3f4f6,#e9ebee)",
        iconColor: "#6b7280",
      };
    case "not_evaluated":
      return {
        icon: FaCircleXmark,
        bg: "linear-gradient(135deg,#ffecec,#ffd6d6)",
        iconColor: "#7f1d1d",
      };
    default:
      return {
        icon: FaFolder,
        bg: "linear-gradient(135deg,#fff8f8,#fff5f5)",
        iconColor: "#6b7280",
      };
  }
};

const ResourceProjectItem: React.FC<ResourceProjectItemProps> = ({
  project,
  onClick,
}) => {
  const visual = getStatusVisual(project.status);
  return (
    <div
      className={styles.resourceItem}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <div
        className={styles.iconContainer}
        style={{
          background: "#fdfdfd",
        }}
      >
        <FaFolderOpen size={16} color="#999" />
      </div>

      <div className={styles.itemInfo}>
        <div className={styles.itemName}>{project.name}</div>

        {project.status && (
          <div
            className={styles.statusIconContainer}
            style={{
              background: visual.bg,
            }}
            aria-hidden
            title={project.status}
          >
            {visual.icon && <visual.icon size={14} color={visual.iconColor} />}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourceProjectItem;
