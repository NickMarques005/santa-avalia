import styled from "styled-components";

export const CardContainer = styled.div`
    max-width: 50%;
    min-width: 26rem;
    width: 30vw;
    min-height: 26rem;
    height: 50vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 25px;
    position: relative;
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
