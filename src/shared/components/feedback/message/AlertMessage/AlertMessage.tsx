import { FC, useState } from "react";
import classNames from "classnames";
import { LuTriangleAlert, LuCircleAlert, LuInfo, LuX } from "react-icons/lu";
import { IconType } from "react-icons";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { AlertMessageProps } from "./types";
import styles from "./AlertMessage.module.scss";

const iconMap: Record<string, IconType> = {
  danger: LuCircleAlert,
  warning: LuTriangleAlert,
  info: LuInfo,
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
  dismissible = false,
  onDismiss,
}) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const IconComponent = icon || iconMap[variant] || LuCircleAlert;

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
          <div className={styles.iconWrap}>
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
          icon={LuX}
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

export default AlertMessage;
