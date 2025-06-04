import styled from "styled-components";

const CircleLogoContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
`;

const CircleLogo = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(0deg, #853030, #EB5555);
    padding: 7px;
    border-radius: 50%;
    height: 3rem;
    width: 3rem;
    box-sizing: border-box;

    img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
`;

const CircleLogoLabel = styled.span`
    font-size: 1rem;
    font-weight: 600;
    color: #ffffff;
`;

const CircleLogoLinkWrapper = styled.a`
    text-decoration: none;
    color: inherit;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
`;

const Styled = {
    CircleLogoContainer,
    CircleLogoLabel,
    CircleLogoLinkWrapper,
    CircleLogo
}

export default Styled;