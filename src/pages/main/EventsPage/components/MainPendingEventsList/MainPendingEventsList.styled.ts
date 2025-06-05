import styled from 'styled-components';

export const ListContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    width: 100%;
`;

export const CardsGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.2rem;

    @media (min-width: 1024px) {
        grid-template-columns: 1fr;
    }

    @media (min-width: 1440px) {
        grid-template-columns: repeat(2, 1fr);
    }
`;
