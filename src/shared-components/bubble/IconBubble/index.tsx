import React from "react";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import "./styles.css";

interface IconBubbleProps {
    iconName?: string;
    iconColor?: string;
    imageSrc?: string;
    altText?: string;
    iconSize?: number;
    bubbleVariant?: string;
}

export const IconBubble: React.FC<IconBubbleProps> = ({
    iconName,
    imageSrc,
    altText = "",
    iconSize = 24,
    iconColor = 'icon--white',
    bubbleVariant = "icon-bubble--red"
}) => {
    return (
        <div
            className={`icon-bubble ${bubbleVariant}`}
        >
            {iconName && (
                <BaseIcon name={iconName} size={iconSize} color={iconColor} />
            )}
            {imageSrc && (
                <img src={imageSrc} alt={altText} />
            )}
        </div>
    );
};