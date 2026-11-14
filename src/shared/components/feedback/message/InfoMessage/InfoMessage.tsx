import { FC, useState } from "react";
import styles from "./InfoMessage.module.scss";
import classNames from "classnames";
import { InfoMessageProps } from "./types";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiInfo,
  FiXCircle,
} from "react-icons/fi";
import { IconType } from "react-icons";
import MessageDismissButton from "../MessageDismissButton";

const iconMap: Record<string, IconType> = {
  success: FiCheckCircle,
  warning: FiAlertCircle,
  error: FiXCircle,
  default: FiInfo,
};

const InfoMessage: FC<InfoMessageProps> = ({
  title,
  description,
  variant = "default",
  className,
  compact = false,
  hasIcon = true,
  iconSize = 20,
  actions,
  dismissible = true,
  onDismiss,
}) => {
  // Fechar vale para ESTE conteúdo: se a mensagem mudar (ex.: outro erro de validação), ela volta a aparecer.
  const contentKey = `${title ?? ""}|${description ?? ""}`;
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);

  if (dismissible && dismissedKey === contentKey) return null;

  const IconComponent = iconMap[variant] || FiInfo;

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
          <div className={styles.icon}>
            <IconComponent color="currentColor" size={iconSize} />
          </div>
        )}
        <div className={styles.texts}>
          {title && <strong className={styles.title}>{title}</strong>}
          {description && <p className={styles.description}>{description}</p>}
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </div>

      {dismissible && (
        <MessageDismissButton compact={compact} onClick={handleDismiss} />
      )}
    </div>
  );
};

export default InfoMessage;
