import styled, { css } from "styled-components";

interface ContainerProps {
    userRole: string | null;
}

export const Container = styled.div<ContainerProps>`
    height: 100vh;
    display: flex;
    flex-direction: column;

    ${({ userRole }) => {
        if (userRole === "administrador") {
            return css`
                background: linear-gradient(-30deg, #1e3e68, #200749);
            `;
        }
        return css`
            background: linear-gradient(-30deg, #681e21, #211e4c);
        `;
    }}
`;

export const Content = styled.div`
    height: 80%;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
`;
