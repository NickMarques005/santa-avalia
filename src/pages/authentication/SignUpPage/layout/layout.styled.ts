import styled from "styled-components";

export const LayoutWrapper = styled.div`
    height: 100vh;
    display: flex;
    flex-direction: column;
`;

export const ContentWrapper = styled.div`
    flex-grow: 1;
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
`;

export const FormSection = styled.div`
    display: flex;
    flex-direction: column;
    width: 48%;
    min-width: 38rem;
`;

export const BackgroundSection = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex: 1;
    height: 100%;
    background: linear-gradient(60deg, #F0F9FF, #FFF9F9);
`;
