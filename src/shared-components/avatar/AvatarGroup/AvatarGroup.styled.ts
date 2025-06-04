import styled from "styled-components";

export const MembersWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 0.65rem;
`;

export const AvatarsContainer = styled.div`
    display: flex;
    position: relative;
`;

export const AvatarWrapper = styled.div`
    position: absolute;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid white;
    background-color: #bbb;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
`;

export const AvatarImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

export const AvatarPlaceholder = styled.div`
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const ExtraAvatar = styled.div`
    background-color: #ffffff;
    color: rgb(80, 24, 24);
    font-weight: bold;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const MembersText = styled.span`
    font-size: 14px;
    font-weight: 500;
    color: #333;
    white-space: nowrap;
`;