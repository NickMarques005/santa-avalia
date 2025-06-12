
import media from "@/shared/styles/styled/media";
import styled from "styled-components";

export const MainContainer = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    background-color: #f8f8f8;
    align-items: center;
    
    ${media.laptop`
        min-width: auto;
    `}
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

    ${media.laptop`
        padding: 4rem 1rem;
        clip-path: ellipse(200% 98% at center top);;
        flex-direction: column;
        height: auto;
    `}
`;

export const InitialContentGrid = styled.div`
    display: flex;
    width: 75%;
    height: 90%;
    position: relative;
    top: -1rem;
    justify-content: center;

    ${media.laptop`
        width: 90%;
        height: 85%;
        flex-direction: column;
        top: 0;
    `}
`;

export const InitContainer = styled.div`
    display: grid;
    grid-template-columns: 50% 50%;
    grid-column-gap: 5%;
    place-items: center self-end;
    max-width: 76.875rem;
    position: relative;
    top: -15px;

    ${media.laptop`
        grid-template-columns: 1fr;
        position: static;
    `}
`;

export const PurposeWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 2rem;
    gap: 2rem;

    ${media.mobile`
        padding: 1rem;
        gap: 1.5rem;
    `}
`;

export const Divider = styled.div`
    width: 100%;
    height: 1.5px;
    background-color: #d8d8d8;
    align-self: center;
`;

export const HighlightsWrapper = styled.div`
    width: 100%;
    padding: 2rem 0;

    ${media.mobile`
        padding: 1rem 0;
    `}
`;

export const CTAWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8rem;
    width: 100%;

    ${media.mobile`
        gap: 4rem;
    `}
`;
