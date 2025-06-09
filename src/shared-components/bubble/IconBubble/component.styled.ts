import styled from "styled-components";


export const BubbleWrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    border-width: 4px;
    border-radius: 50%;
    border-style: solid;
    padding: 10px;
`;

export const BubbleImage = styled.img`
    object-fit: contain;
    width: 100%;
    height: 100%;
    display: block;
`;