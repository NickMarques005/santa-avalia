import React from "react";
import "./styles.css";

interface ToggleLinkProps {
    navigateTo: () => void;
    children: React.ReactNode;
    variant?: string;
    isToggle?: boolean;
}

const ToggleLink: React.FC<ToggleLinkProps> = ({
    navigateTo,
    children,
    variant = "default-link",
    isToggle = false,
}) => {
    return (
        <div className={`default-link ${isToggle ? "toggle-link" : ""}`}>
            <a onClick={navigateTo} className={variant}>
                {children}
            </a>
        </div>
    );
};

export default ToggleLink;