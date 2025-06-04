import styled, { keyframes } from 'styled-components';

export const gradientAnimation = keyframes`
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
`;

export const CurrentEventContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 15rem;
    width: 100%;
    position: relative;
    overflow: hidden;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);

    background: 
        radial-gradient(circle at 30% 30%, rgba(190, 46, 46, 0.5) 0%, transparent 50%),
        radial-gradient(circle at 70% 70%, rgba(93, 85, 237, 0.5) 0%, transparent 40%),
        linear-gradient(135deg, #ad2828, #6a41a0, #40338d);

    background-size: 400% 400%;
    background-repeat: no-repeat;
    animation: ${gradientAnimation} 17s ease-in-out infinite;
`;

export const CurrentEventContent = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.75rem;
    width: 65%;
    color: #eeeeee;
    z-index: 1;
`;

export const EventName = styled.h2`
    font-size: 1.8rem;
    font-weight: 700;
`;

export const EventInfoRow = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 500;
`;

export const EventButtonGroup = styled.div`
    display: flex;
    gap: 0.75rem;
    margin-top: 1rem;
`;

export const OutlineButton = styled.button`
    padding: 0.5rem 1.2rem;
    background-color: transparent;
    border: 2px solid #ffffff;
    color: #ffffff;
    border-radius: 0.5rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        background-color: rgba(255, 255, 255, 0.1);
        transform: translateY(-2px);
    }
`;

export const PrimaryButton = styled.button`
    padding: 0.8rem 1.4rem;
    background-color: #ffffff;
    color: #111827;
    border: none;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s ease, transform 0.2s ease;

    &:hover {
        background-color: #f3f4f6;
        transform: translateY(-2px);
    }
`;

export const CurrentEventImageContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30%;
    height: 100%;
    background-color: rgba(163, 163, 163, 0.1);
    border-radius: 20px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 5px 20px;
    z-index: 1;
`;

export const EventImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0.75rem;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
`;

export const EventIconImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0.8;
    padding: 1.6rem;
`;
