import styled from "styled-components";

export const CardContainer = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    max-width: 70%;
    min-width: 55rem;
    width: 48vw;
    min-height: 30rem;
    height: 58vh;
    gap: 2%;
    padding: 10px;
    box-sizing: border-box;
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

export const BackgroundImage = styled.img`
    object-fit: cover;
    width: 100%;
    height: 100%;
    display: block;
`;
