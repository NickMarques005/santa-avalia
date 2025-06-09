import media from "@/styles/styled/media";
import styled from "styled-components";

export const Container = styled.div`
    width: 99vw;

    ${media.laptop`
        width: 100vw;
        padding: 0 1rem;
    `} 

    ${media.tablet`
        padding: 0 0.5rem;
    `} 

    ${media.mobile`
        padding: 0 0.25rem;
    `}
`;

export const Slide = styled.div`
    display: flex;
    justify-content: center;
    padding-bottom: 2rem;

    ${media.tablet`
        padding-bottom: 1.5rem;
    `}

    ${media.mobile`
        padding-bottom: 1rem;
    `}
`;