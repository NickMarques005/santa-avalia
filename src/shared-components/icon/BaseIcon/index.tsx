import React from "react";
import * as Icons from "react-icons/fa6";
import { BaseIconProps } from "../../../types/components/IconTypes";
import "./styles.css";

export const BaseIcon: React.FC<BaseIconProps> = ({
    name, 
    size = 24, 
    color = "black",
    hasHover = false,
    style
}) => {
    const IconComponent = (Icons as any)[name];

    if (!IconComponent) {
        console.warn(`Ícone "${name}" não encontrado no react-icons`);
        return null;
    }

    return <IconComponent style={style} size={size} color={color} className={`base-icon ${hasHover && "has-hover"}`} />;
};