import { FC } from "react";
import styles from "./InfoMessage.module.scss";
import classNames from "classnames";
import { InfoMessageProps } from "./types";
import { FiCheckCircle, FiAlertCircle, FiInfo, FiXCircle } from "react-icons/fi";

const iconMap = {
  success: <FiCheckCircle />,
  warning: <FiAlertCircle />,
  error: <FiXCircle />,
  default: <FiInfo />,
};

const InfoMessage: FC<InfoMessageProps> = ({
  title,
  description,
  variant = "default",
  className,
  compact = false,
}) => {
  return (
    <div
      className={classNames(
        styles.container,
        styles[variant],
        compact && styles.compact,
        className
      )}
    >
      <div className={styles.icon}>{iconMap[variant]}</div>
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
