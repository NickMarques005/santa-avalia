import styled from "styled-components";

export const MainContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    min-height: 100vh;
    background-color: #f8f8f8;
`;

export const Wrapper = styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const Card = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: center;
    gap: 15px;
    width: 34rem;
    height: 35rem;
    background-color: #faf5f5;
    border-radius: 15px;
    padding: 5rem;
    box-sizing: border-box;
`;

export const ExplanationContainer = styled.div`
    width: 85%;
    align-self: center;
`;

export const ButtonContainer = styled.div`
    width: 100%;
`;
