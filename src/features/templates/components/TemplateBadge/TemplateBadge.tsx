import React from "react";
import clsx from "clsx";
import { TbCube } from "react-icons/tb";
import styles from "./TemplateBadge.module.scss";
import { TemplateBadgeProps } from "./types";

const TemplateBadge: React.FC<TemplateBadgeProps> = ({
  icon: Icon = TbCube,
  size = "md",
  variant = "solid",
  floating = true,
  className,
}) => {
  return (
    <span
      className={clsx(
        styles.badge,
        className,
        styles[`size-${size}`],
        styles[`variant-${variant}`],
        floating && styles.floating,
      )}
    >
      <Icon />
    </span>
  );
};

export default TemplateBadge;
