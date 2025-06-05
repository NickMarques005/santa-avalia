import styled from "styled-components";

export const MainContainer = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    background-color: #f8f8f8;
    align-items: center;
`;

export const MainHeroWrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    height: 120vh;
    min-height: 800px;
    width: 100%;
    overflow: hidden;
    clip-path: ellipse(120% 95% at center top);
    background: linear-gradient(0deg, #c15052, #080305);
`;

export const InitialContentGrid = styled.div`
    display: flex;
    width: 75%;
    height: 90%;
    position: relative;
    top: -1rem;
    justify-content: center;
`;

export const InitContainer = styled.div`
    display: grid;
    grid-template-columns: 50% 50%;
    grid-column-gap: 5%;
    place-items: center self-end;
    max-width: 76.875rem;
    position: relative;
    top: -15px;

    @media (max-width: 1024px) {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
`;

export const PurposeWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8rem;
    padding: 6rem 2rem;
`;

export const Divider = styled.div`
    width: 100%;
    height: 1.5px;
    background-color: #d8d8d8;
    align-self: center;
`;

export const HighlightsWrapper = styled.div`
    width: 100%;
`;

export const CTAWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8rem;
    width: 100%;
`;
