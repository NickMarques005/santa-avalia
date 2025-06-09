import styled from "styled-components";

export const CardContainer = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    width: clamp(55rem, 48vw, 75rem);
    min-width: 55rem;
    height: clamp(33rem, 52vh, 38rem);
    gap: 2%;
    padding: 10px;
    box-sizing: border-box;
    background: linear-gradient(50deg, #F0F9FF, #FFF9F9);
    border-radius: 20px;
    position: relative;
`;

export const BackgroundContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 50%;
    height: 100%;
    border-radius: 15px;
    overflow: hidden;
`;

export const BubbleWrapper = styled.div`
    position: absolute;
    top: -35px;
    left: -35px;
`;

export const BackgroundImage = styled.img`
    object-fit: cover;
    width: 100%;
    height: 100%;
    display: block;
`;
