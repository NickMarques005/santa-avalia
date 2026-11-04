import React from "react";
import clsx from "clsx";
import Button from "@/shared/components/controls/toggle/button/Button";
import { LuLock } from "react-icons/lu";
import styles from "./EventManagementActionCard.module.scss";
import { EventManagementActionCardProps } from "./types";

const BUTTON_PROPS_BY_VARIANT = {
  neutral: { scheme: "neutral", variant: "outline" } as const,
  warning: { scheme: "warning", variant: "outline" } as const,
  danger: { scheme: "danger", variant: "filled" } as const,
  action: { scheme: "danger", variant: "outline" } as const,
};

const EventManagementActionCard: React.FC<EventManagementActionCardProps> = ({
  variant,
  icon: Icon,
  title,
  titleAdornment,
  description,
  lockedReason,
  actionLabel,
  onAction,
  loading = false,
  disabled = false,
  isLoadingCard = false,
}) => {
  if (isLoadingCard) {
    return (
      <div className={clsx(styles.card, styles.skeleton)}>
        <div className={styles.skeletonIcon} />
        <div className={styles.skeletonTextBlock}>
          <div className={styles.skeletonLine} style={{ width: "40%" }} />
          <div className={styles.skeletonLine} style={{ width: "80%" }} />
        </div>
        <div className={styles.skeletonButton} />
      </div>
    );
  }

  const buttonProps = BUTTON_PROPS_BY_VARIANT[variant];
  const isDisabled = disabled || !!lockedReason;

  return (
    <div className={styles.cardWrapper}>
      <div
        className={clsx(
          styles.card,
          styles[`variant-${variant}`],
          isDisabled && styles.cardDisabled,
        )}
      >
        {variant === "action" && <div className={styles.raysLayer} aria-hidden />}

        <div className={styles.iconWrap}>
          <Icon size={22} color="currentColor" />
        </div>

        <div className={styles.textBlock}>
          <div className={styles.titleRow}>
            <h3 className={styles.title}>{title}</h3>
            {titleAdornment}
          </div>
          <p className={styles.description}>{description}</p>
          {lockedReason && (
            <p className={styles.lockedReason}>
              <LuLock size={14} aria-hidden />
              {lockedReason}
            </p>
          )}
        </div>

        <div className={styles.actionWrap}>
          <Button
            scheme={buttonProps.scheme}
            variant={buttonProps.variant}
            onClick={onAction}
            loading={loading}
            disabled={isDisabled}
            className={styles.customButton}
          >
            {actionLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventManagementActionCard;
