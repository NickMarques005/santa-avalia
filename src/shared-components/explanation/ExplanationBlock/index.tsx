import React from "react";
import "./styles.css";

interface ExplanationBlockProps {
    title: string;
    subTitle: string;
    variant?: string;
}

const ExplanationBlock: React.FC<ExplanationBlockProps> = ({ 
    title, 
    subTitle,
    variant
}) => {
    return (
        <div className={`explanation-block ${variant && variant}`}>
            <h2 className="explanation-title">{title}</h2>
            <span className="explanation-subTitle">{subTitle}</span>
        </div>
    );
};

export default ExplanationBlock;