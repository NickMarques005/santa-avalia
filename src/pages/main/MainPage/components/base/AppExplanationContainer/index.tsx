import React from "react";
import "./styles.css";

interface AppExplanationContainerProps {
    title: string;
    subtitle: string;
}

export const AppExplanationContainer: React.FC<AppExplanationContainerProps> = ({
    title,
    subtitle
}) => {

    return (
        <div className="app-explanation-container">
            <h1 className={"main-title"}>{title}</h1>
            <h3 className={"main-subtitle"}>{subtitle}</h3>
        </div>
    );
};