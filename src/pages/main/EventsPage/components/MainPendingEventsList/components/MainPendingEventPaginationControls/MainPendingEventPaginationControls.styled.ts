import styled from 'styled-components';

export const PaginationContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
`;

export const PageButton = styled.button<{ $active: boolean }>`
    background-color: ${({ $active }) => ($active ? '#e63946' : 'white')};
    color: ${({ $active }) => ($active ? 'white' : 'inherit')};
    border: 1px solid ${({ $active }) => ($active ? '#e63946' : '#ccc')};
    border-radius: 10px;
    width: 2.6rem;
    height: 2.6rem;
    font-size: 0.9rem;
    cursor: pointer;
    transition: background-color 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        background-color: ${({ $active }) => ($active ? '#d62839' : '#f0f0f0')};
    }
`;

export const NavButton = styled.button`
    background-color: white;
    border: 1px solid #ccc;
    border-radius: 10px;
    width: 2.6rem;
    height: 2.6rem;
    font-size: 1.8rem;
    cursor: pointer;
    transition: background-color 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        background-color: #f0f0f0;
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`;
