import styled from "styled-components";

export const ProgressBar = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    width: 0%;
    background-color: #e53935;
    z-index: 1000;
    transition: width 0.4s ease, opacity 0.3s ease;
    opacity: 0;
`;
