import { createGlobalStyle } from 'styled-components';

/**
 * Estilos globais da aplicação aplicados via styled-components
 */
export const GlobalStyle = createGlobalStyle`
    *, *::before, *::after {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        }

    :root {
        font-family: ${({ theme }) => theme.fonts.body};
        line-height: 1.5;
        font-weight: 400;
        color: rgba(0, 0, 0, 0.87);
        background-color: ${({ theme }) => theme.colors.background};
        text-rendering: optimizeLegibility;
        -webkit-font-smoothing: antialiased;
    }

    body {
        min-width: 320px;
        min-height: 100vh;
    }

    a {
        color: ${({ theme }) => theme.colors.primary};
        text-decoration: none;
        transition: color 0.2s;

        &:hover {
        color: #edb3b3;
        }
    }

    h1, h2, h3, h4, h5, h6 {
        font-family: ${({ theme }) => theme.fonts.heading};
        font-weight: bold;
        line-height: normal;
        margin: 0;
    }

    p {
        margin: 0;
    }

    input[type="number"] {
        -moz-appearance: textfield;
        appearance: textfield;
    }

    input[type="number"]::-webkit-inner-spin-button,
    input[type="number"]::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }
`;
