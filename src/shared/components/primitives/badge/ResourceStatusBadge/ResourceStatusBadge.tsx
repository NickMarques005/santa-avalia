import React from "react";
import clsx from "clsx";
import styles from "./ResourceStatusBadge.module.scss";
import { ResourceStatusBadgeProps } from "./types";
import { resourceStatusToneColors } from "@/shared/constants/component/resource-status-tone.config";

// Badge de status genérico pra qualquer recurso — recebe o tom já resolvido pelo domínio (ver resource-status-tone.config.ts).
const ResourceStatusBadge: React.FC<ResourceStatusBadgeProps> = ({
  label,
  tone,
  showDot = false,
  size = "md",
  className,
  style,
}) => {
  const colors = resourceStatusToneColors[tone];

  return (
    <span
      className={clsx(styles.badge, styles[`size-${size}`], className)}
      style={{ color: colors.text, background: colors.bg, ...style }}
    >
      {showDot && <span className={styles.dot} style={{ background: colors.dot }} />}
      {label}
    </span>
  );
};

export default ResourceStatusBadge;
