import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { CircularOptionButtonProps } from "./types";
import styles from "./CircularOptionButton.module.scss";
import clsx from "clsx";

const CircularOptionButton = ({
  iconName,
  iconSize,
  iconColor,
  label,
  onClick,
  selected = false,
  colorVariant,
  positionVariant,
  className,
  style
}: CircularOptionButtonProps) => {
  const iconWrapperSize = iconSize ? iconSize * 2.4 : undefined;

  return (
    <div
      onClick={onClick}
      className={clsx(
        styles.optionContainer,
        {
          [styles.optionContainerUp]: positionVariant === "up",
          [styles.optionContainerDown]: positionVariant === "down",
        },
        className
      )}
      style={style}
    >
      <div
        className={clsx(
          styles.iconWrapper,
          {
            [styles.iconWrapperSelected]: selected,
          }
        )}
        style={{
          width: iconWrapperSize ? `${iconWrapperSize}px` : undefined,
          height: iconWrapperSize ? `${iconWrapperSize}px` : undefined,
        }}
      >
        <BaseIcon name={iconName} size={iconSize} color={iconColor} />
      </div>
      <span
        className={clsx(
          styles.label,
          {
            [styles.labelDarkRed]: colorVariant === "dark-red",
            [styles.labelWhite]: colorVariant === "white",
          }
        )}
      >
        {label}
      </span>
    </div>
  );
};

export default CircularOptionButton;
