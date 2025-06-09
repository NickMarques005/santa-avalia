import styled from "styled-components";

export const CardHorizontal = styled.div<{ isDraft: boolean }>`
    background-color: rgb(243, 243, 243);
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    display: flex;
    overflow: hidden;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    opacity: ${({ isDraft }) => (isDraft ? 0.76 : 1)};

    &:hover {
        transform: scale(${({ isDraft }) => (isDraft ? 1.03 : 1.02)});
        box-shadow: ${({ isDraft }) =>
            isDraft ? "none" : "0 6px 18px rgba(0, 0, 0, 0.15)"};
    }
`;

export const CardImageSection = styled.div`
    width: 26%;
    background: radial-gradient(circle at center, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.4)),
        linear-gradient(120deg, rgb(138, 71, 71), rgb(174, 76, 84));
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
`;

export const ImageOverlay = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const EventImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

export const PlaceholderIconContainer = styled.div`
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: radial-gradient(circle at center, rgba(2, 1, 1, 0.112), rgba(91, 45, 45, 0.9));
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const CardContent = styled.div`
    flex: 1;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
`;

export const HeaderRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

export const NameTitle = styled.h3`
    font-size: 18px;
    font-weight: bold;
    color: #333;
`;

export const Description = styled.p`
    font-size: 14px;
    color: #444;
`;

export const InfoRows = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
`;

export const InfoRow = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

export const InfoText = styled.span`
    color: #555;
    font-size: 0.875rem;
`;

export const MembersContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

export const MembersText = styled.span`
    font-size: 0.875rem;
    color: #374151;
`;

export const Button = styled.button`
    align-self: flex-end;
    padding: 0.8rem 1.4rem;
    background-color: #c62828;
    color: white;
    font-size: 14px;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    transition: background-color 0.3s ease, transform 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;

    &:hover {
        background-color: #7e0909;
        transform: scale(1.05);
    }
`;
