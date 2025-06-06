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
    }
`;

export const DateContainer = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 20%;
    background-color: #f5f5f5;
    border-radius: 5px;
    box-shadow: rgba(0,0,0,0.2) 0px 0px 12px;
`;

export const Date = styled.h2`
    font-size: 2rem;
    color: rgb(16, 15, 15);
    font-weight: 700;
`;

export const Weekday = styled.span`
    font-size: 1rem;
    color: rgb(80, 72, 72);
`;

export const Content = styled.div`
    display: flex;
    flex-direction: row;
    gap: 0.75rem;
    z-index: 1;
    width: 100%;
`;

export const InfoEvent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    width: 75%;
`;

export const SubInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`;

export const Title = styled.h3`
    font-size: 1.125rem;
    font-weight: 600;
    color: #333;
`;

export const Description = styled.p`
    font-size: 0.95rem;
    color: #555;
`;

export const MetaInfo = styled.div`
    display: flex;
    gap: 0.7rem;
    font-size: 0.9rem;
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
`;

export const ViewButton = styled.button`
    background-color: #e63946;
    color: white;
    padding: 1rem 1.4rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.9rem;
    transition: background-color 0.2s ease;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    align-self: flex-end;

    &:hover {
        background-color: #d62839;
    }
`;
