import media from '@/shared/styles/styled/media';
import styled from 'styled-components';

export const Card = styled.div`
    background-color: white;
    border-radius: 15px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.08);
    padding: 1.5rem;
    display: flex;
    gap: 2.5rem;
    position: relative;
    min-height: 10rem;
    overflow: hidden;
    transition: transform 0.2s ease;

    &:hover {
        transform: translateY(-4px);
    }

    &::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(135deg, #c6577c, #e00031, #e63946);
        clip-path: polygon(0 0, 18% 0, 0 80%, 0 50%);
        z-index: 0;

        ${media.laptop`
            clip-path: polygon(0 0, 22% 0, 0 60%, 0 50%);
        `}

        ${media.tablet`
            clip-path: polygon(0 0, 25% 0, 0 40%, 0 50%);
        `}

        ${media.mobile`
            clip-path: polygon(0 0, 35% 0, 0 30%, 0 50%);
        `}
    }

    ${media.tablet`
        flex-direction: column;
        gap: 1.5rem;
        padding: 1.25rem;
    `}

    ${media.mobile`
        padding: 1rem;
        gap: 1rem;
    `}
`;

export const DateContainer = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 12rem;    
    aspect-ratio: 1 / 1;
    background-color: #f5f5f5;
    border-radius: 5px;
    box-shadow: rgba(0, 0, 0, 0.2) 0px 0px 12px;

    ${media.laptop`
        width: 14rem;
    `}

    ${media.tablet`
        width: 100%;
        aspect-ratio: unset;         
        flex-direction: row;
        justify-content: space-between;
        padding: 0.5rem 0.8rem;
    `}
`;

export const Date = styled.h2`
    font-size: clamp(1.4rem, 2.5vw + 0.5rem, 1.8rem);
    color: rgb(16, 15, 15);
    font-weight: 700;
`;

export const Weekday = styled.span`
    font-size: clamp(0.875rem, 1.5vw, 1rem);
    color: rgb(80, 72, 72);
`;

export const Content = styled.div`
    display: flex;
    flex-direction: row;
    gap: 0.75rem;
    z-index: 1;
    width: 100%;

    ${media.laptop`
        flex-direction: column;
    `}
`;

export const InfoEvent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    width: 100%;
`;

export const SubInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`;

export const Title = styled.h3`
    font-size: clamp(1.1rem, 1.8vw + 0.3rem, 1.3rem);
    font-weight: 600;
    color: #333;
`;

export const Description = styled.p`
    font-size: clamp(0.9rem, 1.5vw, 1rem);
    color: #555;
`;

export const MetaInfo = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.7rem;
    font-size: clamp(0.8rem, 1.3vw, 0.9rem);
    color: #666;
`;

export const InfoRow = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;
`;

export const InfoText = styled.span``;

export const Actions = styled.div`
    width: 100%;
    display: flex;
    justify-content: flex-end;

    ${media.tablet`
        justify-content: center;
    `}
`;

export const ViewButton = styled.button`
    background-color: #e63946;
    color: white;
    padding: 1rem 1.4rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: clamp(0.85rem, 1.3vw, 0.95rem);
    transition: background-color 0.2s ease;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    align-self: flex-end;

    &:hover {
        background-color: #d62839;
    }

    ${media.mobile`
        width: 100%;
    `}
`;
