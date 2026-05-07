import { FC } from "react";
import clsx from "clsx";
import styles from "./BadgeWrapper.module.scss";
import { BadgeWrapperProps } from "./types";

const BadgeWrapper: FC<BadgeWrapperProps> = ({
  children,
  badge,
  position = "top-right",
  showBadge = true,
  maxCount = 99,
  className,
  badgeClassName,
}) => {
  const shouldShowBadge = showBadge && badge !== null && badge !== undefined;

  const renderBadgeContent = () => {
    if (typeof badge === "number") {
      return badge > maxCount ? `${maxCount}+` : badge;
    }
    return badge;
  };

  return (
    <div className={clsx(styles.badgeWrapper, className)}>
      {children}
      {shouldShowBadge && (
        <span
          className={clsx(
            styles.badge,
            styles[position],
            badgeClassName
          )}
          aria-hidden="true"
        >
          {renderBadgeContent()}
        </span>
      )}
    </div>
  );
};

export default BadgeWrapper;