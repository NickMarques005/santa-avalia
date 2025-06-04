import React from "react";
import { IconBubbleProps } from "./types";
import * as Styled from "./IconBubble.styled";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";

const IconBubble: React.FC<IconBubbleProps> = ({
    iconName,
    imageSrc,
    altText = "",
    iconSize = 24,
    iconColor = "#fff",
    bubbleColor = "#9a3838",
    borderColor = "#f8dddd",
    size = 96
}) => {
    return (
        <Styled.BubbleWrapper
            style={{
                background: bubbleColor,
                borderColor: borderColor,
                width: size,
                height: size
            }}
        >
            {iconName && (
                <BaseIcon name={iconName} size={iconSize} color={iconColor} />
            )}
            {imageSrc && (
                <Styled.BubbleImage src={imageSrc} alt={altText} />
            )}
        </Styled.BubbleWrapper>
    );
};

export default IconBubble;