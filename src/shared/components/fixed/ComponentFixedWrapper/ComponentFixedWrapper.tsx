import React from "react";
import { ComponentFixedWrapperProps } from "./types";

const ComponentFixedWrapper: React.FC<ComponentFixedWrapperProps> = ({
    children,
    position = "bottom-right",
    spacing = "md",
    zIndex,
    className = "",
    style,
}) => {
    const positionClass = `component-fixed-${position}`;
    const spacingClass = spacing !== "md" ? `component-fixed-spacing-${spacing}` : "";

    const combinedClassName = [
        positionClass,
        spacingClass,
        className,
    ].filter(Boolean).join(" ");

    const combinedStyle: React.CSSProperties = {
        ...style,
        ...(zIndex !== undefined && { zIndex }),
    };

    return (
        <div
            className={combinedClassName}
            style={Object.keys(combinedStyle).length > 0 ? combinedStyle : undefined}
        >
            {children}
        </div>
    );
};

export default ComponentFixedWrapper;