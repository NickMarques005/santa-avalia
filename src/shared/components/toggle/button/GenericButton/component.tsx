import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./GenericButton.module.scss";
import clsx from "clsx";
import { GenericButtonProps } from "./types";

const GenericButton = ({
  onClick,
  textLabel,
  iconLeft,
  iconRight,
  variant = "default",
  subVariant,
  className,
}: GenericButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={clsx(
        styles.container,
        styles[variant],
        subVariant && styles[`${variant}--${subVariant}`],
        className
      )}
    >
      {iconLeft && (
        <BaseIcon
          name={iconLeft.name}
          size={iconLeft.size}
          color={iconLeft.color}
        />
      )}

      {textLabel && <span className={styles.label}>{textLabel}</span>}

      {iconRight && (
        <BaseIcon
          name={iconRight.name}
          size={iconRight.size}
          color={iconRight.color}
        />
      )}
    </button>
  );
};

export default GenericButton;
