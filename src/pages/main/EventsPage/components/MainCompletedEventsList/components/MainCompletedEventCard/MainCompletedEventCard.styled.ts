import styled from 'styled-components';

export const Card = styled.div`
    background: white;
    border-radius: 20px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    width: 100%;
    max-width: 1200px;
    display: flex;
    gap: 2rem;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    margin-inline: auto;
    margin-block: 2rem;
    height: 26rem;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
    }
`;

export const DateContainer = styled.div`
    background-color: #7b2629;
    color: white;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 8rem;
    border-radius: 16px 0 0 16px;
    position: relative;

    p {
        font-size: 1.1rem;
        font-weight: 600;
        letter-spacing: 1px;
        text-transform: uppercase;
        margin: 0;
    }

    span {
        font-size: 2.8rem;
        font-weight: 800;
        line-height: 1;
        margin-top: 0.3rem;
    }
`;

export const DateYearBox = styled.div`
    position: absolute;
    top: 15px;
    right: 16%;

    span {
        color: #e1d6d676;
        font-size: 2rem;
    }
`;

export const EventWrapper = styled.div`
    flex: 1;
    display: flex;
    gap: 1.5rem;
    padding: 1.5rem;
`;

export const ImageWrapper = styled.div`
    flex: 1;
    background-color: #f0f0f0;
    min-width: 40%;
    overflow: hidden;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`;

export const EventIconContainer = styled.div`
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background-color: rgba(0, 0, 0, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 5px 20px;
`;

export const Content = styled.div`
    flex: 2;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding: 1.5rem;
    gap: 1rem;
`;

export const EventInfoContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    p {
        color: #666;
    }
`;

export const Title = styled.h3`
    font-size: 1.8rem;
    font-weight: 700;
    color: #333;
`;

export const MetaInfoContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    flex: 1;
    border-radius: 10px;
    border: 1px solid #dfdfdf;
    padding: 1.2rem;
`;

export const MetaInfoRow = styled.div`
    display: flex;
    flex-direction: row;
    gap: 7px;
    align-items: center;
`;

export const MetaInfoText = styled.p`
    color: #9d9b9b;
    font-size: 1rem;
`;
