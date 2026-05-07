import React from "react";
import BaseBadge from "../BaseBadge";
import { TextBadgeProps } from "./types";

const TextBadge: React.FC<TextBadgeProps> = ({ text, className, style, size }) => {
  if (!text) return null;

  return (
    <BaseBadge
      content={text}
      variant="text"
      className={className}
      style={style}
      size={size}
    />
  );
};

export default TextBadge;