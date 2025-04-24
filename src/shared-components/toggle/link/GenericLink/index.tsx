import React from "react";
import "./styles.css";

interface ToggleLinkProps {
    href: string;
    children: React.ReactNode;
    variant?: string;
    isToggle?: boolean;
}

const ToggleLink: React.FC<ToggleLinkProps> = ({
    href,
    children,
    variant = "default-link",
    isToggle = false,
}) => {
    return (
        <div className={isToggle ? "toggle-link" : ""}>
            <a href={href} className={variant}>
                {children}
            </a>
        </div>
    );
};

export default ToggleLink;