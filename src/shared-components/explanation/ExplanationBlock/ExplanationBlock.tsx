import React from "react";
import { ExplanationBlockProps } from "./types";
import * as Styled from "./ExplanationBlock.styled";

const ExplanationBlock: React.FC<ExplanationBlockProps> = ({
    title,
    subTitle,
    variant = "default"
}) => {
    return (
        <Styled.BlockWrapper variant={variant}>
            <Styled.Title>{title}</Styled.Title>
            <Styled.SubTitle>{subTitle}</Styled.SubTitle>
        </Styled.BlockWrapper>
    );
};

export default ExplanationBlock;