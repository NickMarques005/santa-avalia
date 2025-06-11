import media from '@/shared/styles/styled/media';
import styled from 'styled-components';

export const Container = styled.section`
    width: 100%;
    padding: 5rem 2rem;
    display: flex;
    justify-content: center;
    position: relative;
    overflow: hidden;
`;

export const BackgroundParallelogram = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(177, 59, 98, 0.7);
    z-index: 0;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const BackgroundText = styled.h2`
    color: white;
    font-size: clamp(3rem, 8vw, 8rem);
    font-weight: 800;
    opacity: 0.7;
    user-select: none;
    text-transform: uppercase;
    letter-spacing: 4px;

    ${media.mobile`
        font-size: clamp(2rem, 6vw, 2.4rem);
        letter-spacing: 2px;
    `}
`;

export const Wrapper = styled.div`
    position: relative;
    width: 100%;
    max-width: 500px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    z-index: 1;
    height: 460px;
    
    ${media.laptop`
        height: 300px;
    `}

    ${media.mobile`
        height: 200px;
    `}

    img {
        position: absolute;
        opacity: 0.4;
        height: 650px;
        object-fit: cover;

        ${media.laptop`
            max-height: 500px;
        `}

        ${media.mobile`
            max-height: 330px;
            bottom: -50%;
        `}
    }
`;

export const CTAButton = styled.button`
    position: absolute;
    bottom: -10px;
    z-index: 2;
    color: #4c2121;
    padding: 1.4rem 5rem;
    font-size: 1.25rem;
    font-weight: 600;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    background: linear-gradient(0deg, rgb(243, 234, 234), rgb(235, 255, 255));

    &:hover {
        transform: scale(1.02);
        background: linear-gradient(0deg, rgb(255, 255, 255), rgb(255, 255, 255));
        border-radius: 40px;
        box-shadow: 0 5px 60px rgba(255, 0, 0, 0.2), 0 5px 60px rgba(255, 0, 0, 0.2);
        color: #411515;
    }

    ${media.tablet`
        font-size: 1.025rem;
        padding: 1.2rem 4rem;
        bottom: -30px;
    `}
`;
