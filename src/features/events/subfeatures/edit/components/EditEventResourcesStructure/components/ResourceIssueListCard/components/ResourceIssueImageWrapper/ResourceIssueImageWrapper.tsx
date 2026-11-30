import React from "react";
import clsx from "clsx";
import { LuTriangleAlert } from "react-icons/lu";
import { ResourceKind } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { KIND_ICON } from "@/features/events/constants/resourceKindVisuals";
import styles from "./ResourceIssueImageWrapper.module.scss";

interface ResourceIssueImageWrapperProps {
  kind: ResourceKind;
  imageUrl?: string;
  isAttention?: boolean;
  severity?: "danger" | "warning";
}

const ResourceIssueImageWrapper: React.FC<ResourceIssueImageWrapperProps> = ({
  kind,
  imageUrl,
  isAttention = false,
  severity = "warning",
}) => {
  const Icon = KIND_ICON[kind];

  return (
    <div className={styles.wrapper}>
      {imageUrl ? (
        <img src={imageUrl} alt="" className={styles.image} />
      ) : (
        <div className={styles.fallback}>
          <Icon size={20} />
        </div>
      )}

      {isAttention && (
        <span
          className={clsx(
            styles.warningBadge,
            styles[`warningBadge_${severity}`],
          )}
          aria-hidden="true"
        >
          <LuTriangleAlert size={14} />
        </span>
      )}
    </div>
  );
};

export default ResourceIssueImageWrapper;
