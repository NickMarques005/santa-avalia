import styled from "styled-components";

const MessageContainer = styled.div<{ variant?: string }>`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;

    span {
        font-size: 16px;
        color: ${({ variant }) => (variant === "custom-white" ? "white" : "#333")};
    }
`;

const Styled = {
    MessageContainer
};

export default Styled;
