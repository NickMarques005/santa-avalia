import styled from "styled-components";

const LogoContainer = styled.div<{ variant?: string }>`
    display: flex;
    align-items: center;
    gap: 4px;

    &.custom-presentation img {
        width: 8.8rem;
        height: 8.8rem;
    }
`;

const LogoImage = styled.img<{ width?: string | number; height?: string | number }>`
    width: ${({ width }) => (width ? width : "45px")};
    height: ${({ height }) => (height ? height : "45px")};
    object-fit: contain;
`;

const LogoLabel = styled.span<{ variant?: string }>`
    font-size: 1.2rem;
    font-weight: 600;
    color: ${({ variant }) => (variant === "custom-white" ? "white" : "#b30000")};
`;

const LogoLinkWrapper = styled.a`
    text-decoration: none;
    color: inherit;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
`;

const Styled = {
    LogoContainer,
    LogoImage,
    LogoLabel,
    LogoLinkWrapper
};

export default Styled;

