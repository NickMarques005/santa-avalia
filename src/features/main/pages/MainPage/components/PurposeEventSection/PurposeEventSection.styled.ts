import media from '@/shared/styles/styled/media';
import styled from 'styled-components';

export const Section = styled.section`
    display: flex;
    flex-direction: column;
    justify-content: center;
    background-color: #f8f8f8;
    gap: 3rem;
`;

export const Content = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    max-width: 1200px;
    width: 100%;
    gap: 3rem;
    margin: 0 auto;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 0rem;
    }

    @media (max-width: 600px) {
        gap: 0rem;
        padding-inline: 2rem;
    }
`;

export const ImageWrapper = styled.div`
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;

    &::before {
        content: '';
        position: absolute;
        width: 30rem;
        height: 22rem;
        background: radial-gradient(
        circle at 20% 20%,
        rgb(152, 66, 93),
        rgb(201, 77, 77) 100%
        );
        border-radius: 60% 40% 60% 40% / 50% 60% 40% 50%;
        z-index: 1;

        ${media.laptop`
            width: 80%;
            height: 80%;
        `}

    }
`;

export const Image = styled.img`
    width: 100%;
    object-fit: contain;
    z-index: 2;
    position: relative;
    padding: 2.5rem;

    @media (max-width: 900px) {
        padding: 2rem;
    }

    @media (max-width: 600px) {
        padding: 1rem;
    }
`;

export const TextWrapper = styled.div`
    h2 {
        font-size: clamp(1.65rem, 4.5vw, 2.05rem);
        color: #a83234;
        margin-bottom: 1.5rem;
    }

    p {
        font-size: clamp(1rem, 2.8vw, 1.2rem);;
        line-height: 1.7;
        color: #333;
    }
`;
