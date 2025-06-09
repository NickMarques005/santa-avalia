import styled from "styled-components";

export const CardContainer = styled.div`
    max-width: 50%;
    min-width: 28rem;
    width: 30vw;
    min-height: 26rem;
    height: 50vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 25px;
    position: relative;
    box-sizing: border-box;
    background: linear-gradient(50deg, #F0F9FF, #FFF9F9);
    border-radius: 20px;
`;

export const ExplanationContainer = styled.div`
    width: 70%;
    min-height: 35%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`;

export const HelpButtonContainer = styled.div`
    position: absolute;
    top: 25px;
    right: 25px;
`;
