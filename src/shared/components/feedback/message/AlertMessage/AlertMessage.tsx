import { FC, useState } from "react";
import classNames from "classnames";
import { LuTriangleAlert, LuCircleAlert, LuCircleCheck, LuInfo } from "react-icons/lu";
import { IconType } from "react-icons";
import MessageDismissButton from "../MessageDismissButton";
import { AlertMessageProps } from "./types";
import styles from "./AlertMessage.module.scss";

const iconMap: Record<string, IconType> = {
  danger: LuCircleAlert,
  warning: LuTriangleAlert,
  info: LuInfo,
  success: LuCircleCheck,
};

const AlertMessage: FC<AlertMessageProps> = ({
  title,
  description,
  variant = "danger",
  className,
  compact = false,
  hasIcon = true,
  icon,
  iconSize = 18,
  actions,
  dismissible = true,
  onDismiss,
}) => {
  // Fechar vale para ESTE conteúdo (título + descrição em texto): mudou a mensagem, ela volta a aparecer.
  const contentKey = `${title ?? ""}|${typeof description === "string" ? description : ""}`;
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);

  if (dismissible && dismissedKey === contentKey) return null;

  const IconComponent = icon || iconMap[variant] || LuCircleAlert;

  const handleDismiss = () => {
    setDismissedKey(contentKey);
    onDismiss?.();
  };

  return (
    <div
      className={classNames(
        styles.container,
        styles[variant],
        compact && styles.compact,
        dismissible && styles.hasDismiss,
        className,
      )}
    >
      <div className={styles.content}>
        {hasIcon && (
          <div className={styles.iconWrap}>
            <IconComponent color="currentColor" size={iconSize} />
          </div>
        )}
        <div className={styles.texts}>
          {title && <strong className={styles.title}>{title}</strong>}
          {description && <div className={styles.description}>{description}</div>}
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </div>

      {dismissible && (
        <MessageDismissButton compact={compact} onClick={handleDismiss} />
      )}
    </div>
  );
};

export default AlertMessage;
