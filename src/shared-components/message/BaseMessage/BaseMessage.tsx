import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import Styled from "./BaseMessage.styled";
import { BaseMessageProps } from "./types";
import React from "react";

const BaseMessage: React.FC<BaseMessageProps> = ({
    iconName,
    iconColor,
    iconSize,
    messageText,
    variant,
    className,
    style
}) => {
    return (
        <Styled.MessageContainer variant={variant} className={className} style={style}>
            {iconName && (
                <BaseIcon name={iconName} color={iconColor} size={iconSize} />
            )}
            <span>{messageText}</span>
        </Styled.MessageContainer>
    );
};

export default BaseMessage;
