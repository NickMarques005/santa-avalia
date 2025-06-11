import media from '@/shared/styles/styled/media';
import styled from 'styled-components';

export const Section = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    z-index: 2;
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;

    ${media.laptop`
        position: absolute;
        top: 60%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 0;
        opacity: 0.4;
        height: 100vh;
        min-height: 750px;
        width: 140vw;
    `}

    ${media.mobile`
        width: 500px;
        height: 500px;
        top: 23rem;
    `}
`;

export const Container = styled.div`
    position: relative;
    width: 100%;
    height: 100%;

    
`;

export const Image = styled.img`
    width: 100%;
    height: 100%;
    object-fit: contain;
`;
