import { FC, useState } from "react";
import styles from "./InfoMessage.module.scss";
import classNames from "classnames";
import { InfoMessageProps } from "./types";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiInfo,
  FiXCircle,
  FiX,
} from "react-icons/fi";
import { IconType } from "react-icons";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";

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
  dismissible = false,
  onDismiss,
}) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const IconComponent = iconMap[variant] || FiInfo;

  const handleDismiss = () => {
    setDismissed(true);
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
        </div>
      </div>

      {dismissible && (
        <IconToggleButton
          className={"toggle-compact-responsive"}
          icon={FiX}
          iconSize={14}
          ariaLabel="Fechar mensagem"
          scheme="neutral"
          variant="ghost"
          size={compact ? "xs" : "sm"}
          radius="circle"
          onClick={handleDismiss}
        />
      )}
    </div>
  );
};

export default InfoMessage;
