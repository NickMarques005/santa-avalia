import { FC } from "react";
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
  iconSize = 16,
}) => {

  const IconComponent = iconMap[variant] || FiInfo;

  return (
    <div
      className={classNames(
        styles.container,
        styles[variant],
        compact && styles.compact,
        className,
      )}
    >
      {hasIcon && (
        <div className={styles.icon}>
          {IconComponent && (
            <IconComponent color={"currentColor"} size={iconSize} />
          )}
        </div>
      )}
      <div className={styles.texts}>
        {title && !compact && <strong className={styles.title}>{title}</strong>}
        {description && (
          <p className={styles.description}>
            {compact && !title ? description : description}
          </p>
        )}
      </div>
    </div>
  );
};

export default InfoMessage;
