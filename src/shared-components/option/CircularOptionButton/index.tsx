import React from "react";
import "./styles.css";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";

interface CircularOptionButtonProps {
    iconName: string;
    iconSize: number;
    iconColor?: string;
    label: string;
    onClick?: () => void;
    selected?: boolean;
    optionVariant?: string;
}

const CircularOptionButton: React.FC<CircularOptionButtonProps> = ({
    iconName,
    iconSize,
    iconColor,
    label,
    onClick,
    selected = false,
    optionVariant
}) => {
    return (
        <div
            className={`circular-option ${optionVariant ?? ""} ${selected ? "selected" : ""}`}
            onClick={onClick}
        >
            <div className="circular-icon-wrapper">
                <BaseIcon name={iconName} size={iconSize} color={iconColor} />
            </div>
            <span>{label}</span>
        </div>
    );
};

export default CircularOptionButton;