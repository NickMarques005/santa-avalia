import React from "react";
import { IconBubbleProps } from "./types";
import styles from "./IconBubble.module.scss";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";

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
        <div
            className={styles.bubbleWrapper}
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
                <img src={imageSrc} alt={altText} className={styles.bubbleImage} />
            )}
        </div>
    );
};

export default IconBubble;
