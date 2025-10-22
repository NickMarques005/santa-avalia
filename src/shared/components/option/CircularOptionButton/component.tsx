import BaseIcon from "@/shared/components/icon/BaseIcon";
import { CircularOptionButtonProps } from "./types";
import styles from "./CircularOptionButton.module.scss";
import clsx from "clsx";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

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
  style,
}: CircularOptionButtonProps) => {
  const { isTabletOrLarger } = useResponsive();

  const size = iconSize ?? 40;
  const iconWrapperSize = size * (isTabletOrLarger ? 2.4 : 2.0); // menor em telas pequenas

  const showPositionVariant = isTabletOrLarger && positionVariant;

  return (
    <div
      onClick={onClick}
      className={clsx(
        styles.optionContainer,
        {
          [styles.optionContainerUp]: showPositionVariant === "up",
          [styles.optionContainerDown]: showPositionVariant === "down",
        },
        className
      )}
      style={style}
    >
      <div
        className={clsx(styles.iconWrapper, {
          [styles.iconWrapperSelected]: selected,
        })}
        style={{
          width: `${iconWrapperSize}px`,
          height: `${iconWrapperSize}px`,
        }}
      >
        <BaseIcon name={iconName} size={size} color={iconColor} />
      </div>
      <span
        className={clsx(styles.label, {
          [styles.labelDarkRed]: colorVariant === "dark-red",
          [styles.labelWhite]: colorVariant === "white",
        })}
      >
        {label}
      </span>
    </div>
  );
};

export default CircularOptionButton;