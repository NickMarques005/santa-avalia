import React from "react";
import * as Icons from "react-icons/fa6";
import { BaseIconProps } from "./types";
import styles from "./BaseIcon.module.scss";
import clsx from "clsx";

const BaseIcon: React.FC<BaseIconProps> = ({
  name,
  size = 24,
  color = "black",
  hasHover = false,
  style
}) => {
  const IconComponent = (Icons as any)[name];

  if (!IconComponent) {
    console.warn(`Ícone "${name}" não encontrado em react-icons/fa6`);
    return null;
  }

  return (
    <span
      className={clsx(styles.iconWrapper, {
        [styles.hasHover]: hasHover
      })}
    >
      <IconComponent size={size} color={color} style={style} />
    </span>
  );
};

export default BaseIcon;
