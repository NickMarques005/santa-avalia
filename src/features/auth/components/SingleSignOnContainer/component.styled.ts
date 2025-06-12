import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;
`;

export const Divider = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    gap: 0.5rem;
`;

export const Line = styled.span`
    flex: 1;
    height: 1px;
    background-color: #ccc;
`;

export const DividerText = styled.span<{ $type: "light" | "default" }>`
    font-size: 0.85rem;
    white-space: nowrap;
    color: ${({ $type }) => ($type === "light" ? "#d2d7e6" : "#AA9292")};
`;

export const ButtonsContainer = styled.div`
    display: flex;
    justify-content: center;
    gap: 1rem;
    width: 100%;
`;
