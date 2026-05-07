import React from "react";
import BaseBadge from "../BaseBadge";
import { CounterBadgeProps } from "./types";

const CounterBadge: React.FC<CounterBadgeProps> = ({
  count,
  size = "md",
  max = 99,
  className,
  style,
}) => {
  if (count <= 0) return null;

  return (
    <BaseBadge
      content={count}
      max={max}
      variant="counter"
      className={className}
      style={style}
      size={size}
    />
  );
};

export default CounterBadge;
