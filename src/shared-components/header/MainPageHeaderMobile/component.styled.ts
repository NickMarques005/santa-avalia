import styled from "styled-components";

export const Header = styled.header`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 5rem;
    background: linear-gradient(90deg, #ffffff, #feebeb);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 1rem;
    z-index: 10;
    box-shadow: rgba(50, 50, 93, 0.5) 0px 20px 50px -10px,
        rgba(0, 0, 0, 0.3) 0px 15px 30px -15px;
`;

export const MenuButton = styled.button`
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
`;
