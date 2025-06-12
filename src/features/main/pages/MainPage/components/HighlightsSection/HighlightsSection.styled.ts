import media from '@/shared/styles/styled/media';
import styled from 'styled-components';

export const Section = styled.section`
    width: 100%;
    padding: 4rem 2rem;
    background: 
        radial-gradient(circle at 20% 30%, rgba(168, 50, 52, 0.6) 0%, transparent 50%),
        linear-gradient(135deg, rgba(168, 50, 141, 0.8), rgba(94, 22, 26, 0.9));
    color: #fff;
    box-shadow: rgba(168, 50, 52, 0.6) 0px 0px 55px;
`;

export const TitleContainer = styled.div`
    text-align: center;
    max-width: 800px;
    margin: 0 auto 3rem;

    ${media.laptop`
        max-width: 550px;
    `}

    h2 {
        font-size: 1.8rem;
        margin-bottom: 0.8rem;
        color: #fff;
    }

    p {
        font-size: 1rem;
        color: #eaeaea;
        line-height: 1.5;
    }
`;

export const Container = styled.div`
    max-width: 900px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: 2rem;

    ${media.tablet`
        grid-template-columns: 1fr;
        gap: 1.5rem;
        width: 70vw;
        min-width: 400px;
    `}

    ${media.mobile`
        min-width: auto;
        width: 100%;
    `}

`;

export const Card = styled.div`
    display: flex;
    flex-direction: column;
    background-color: rgba(213, 82, 113, 0.3);
    backdrop-filter: blur(6px);
    border-bottom-right-radius: 1.2rem;
    border-top-left-radius: 1.2rem;
    padding: 1.5rem;
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    text-align: center;
    align-items: center;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.35);
    }

    ${media.tablet`
        flex-direction: column;
        height: auto;
    `}

    h3 {
        font-size: 1.15rem;
        margin-bottom: 0.8rem;
        color: #fff;
    }

    p {
        font-size: 0.876rem;
        line-height: 1.5;
        color: #eaeaea;
    }
`;

export const IconWrapper = styled.div`
    width: 50px;
    height: 50px;
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
    font-size: 1.5rem;
    color: #fff;
`;
