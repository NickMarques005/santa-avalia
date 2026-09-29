import React from "react";
import clsx from "clsx";
import BasePopover from "../BasePopover";
import styles from "./InfoPopover.module.scss";
import { InfoPopoverProps } from "./types";

const InfoPopover: React.FC<InfoPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  icon: Icon,
  scheme = "warning",
  title,
  description,
  placement = "top",
  maxWidth = 260,
  className,
  onMouseEnter,
  onMouseLeave,
}) => {
  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement={placement}
      maxWidth={maxWidth}
      className={clsx(styles.popoverContainer, className)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={styles.header}>
        {Icon && (
          <span className={clsx(styles.iconWrap, styles[`scheme-${scheme}`])}>
            <Icon size={16} color="currentColor" />
          </span>
        )}
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.description}>{description}</div>
    </BasePopover>
  );
};

export default InfoPopover;
