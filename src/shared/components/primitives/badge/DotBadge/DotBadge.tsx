import React from "react";
import BaseBadge from "../BaseBadge";
import { DotBadgeProps } from "./types";

const DotBadge: React.FC<DotBadgeProps> = ({ className, style }) => {
  // O BaseBadge retorna só um ponto se a variante for 'dot'
  return <BaseBadge variant="dot" className={className} style={style} />;
};

export default DotBadge;
