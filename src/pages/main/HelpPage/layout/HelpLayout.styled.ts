import styled from "styled-components";

export const MainContainer = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    background-color: #f8f8f8;
    align-items: center;
`;

export const MainHeroWrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    height: 120vh;
    min-height: 800px;
    width: 100%;
    overflow: hidden;
    clip-path: ellipse(120% 95% at center top);
    background: linear-gradient(0deg, #c15052, #080305);
`;
