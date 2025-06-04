import styled from "styled-components";

export const ToastContent = styled.div`
    display: flex;
    align-items: center;
    padding: 0.6rem 1rem;
    background: linear-gradient(60deg, #6f3153, #b02222);
`;

export const IconContainer = styled.div`
    padding-right: 10px;
`;

export const TextContent = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 5px 5px 15px;
    box-sizing: border-box;

    strong {
        font-size: 18px;
        color: #f6cece;
    }

    p {
        font-size: 1rem;
        color: #f6cece;
    }
`;
