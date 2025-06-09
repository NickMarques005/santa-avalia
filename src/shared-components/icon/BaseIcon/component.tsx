import React from "react";
import * as Icons from "react-icons/fa6";
import { BaseIconProps } from "./types";
import * as Styled from "./component.styled";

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
        <Styled.IconWrapper hasHover={hasHover}>
            <IconComponent size={size} color={color} style={style} />
        </Styled.IconWrapper>
    );
};

export default BaseIcon;