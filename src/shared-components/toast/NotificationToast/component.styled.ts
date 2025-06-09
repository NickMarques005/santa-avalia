import styled from "styled-components";

export const ToastContent = styled.div`
    display: flex;
    align-items: center;
    padding: 0.6rem 1rem;
    background: linear-gradient(60deg, #f9f0f0, #fbf7f7);
`;

export const IconContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(0deg, rgb(64, 38, 91), rgb(182, 63, 63));
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    margin-right: 10px;
`;

export const TextContent = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 5px 5px 15px;
    box-sizing: border-box;

    strong {
        color: #000;
        font-size: 18px;
    }

    p {
        color: rgb(42, 33, 33);
        font-size: 1rem;
    }
`;