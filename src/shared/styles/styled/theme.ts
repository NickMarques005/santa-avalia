/**
 * Define o tema da aplicação contendo cores, fontes, breakpoints, espaçamentos, 
 * bordas arredondadas, sombras e z-index para uso consistente em styled-components.
 */

export const theme = {
    colors: {
        primary: '#7B2629',
        secondary: '#EDB3B3',
        background: '#f8f8f8',
        white: '#ffffff',
        black: '#000000',
        gray: '#d8d8d8',
        text: '#333333',
        success: '#28a745',
        danger: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8',
        muted: '#6c757d',
    },
    fonts: {
        body: "'Inter', sans-serif",
        heading: "'Poppins', sans-serif",
        monospace: "'Fira Code', monospace",
    },
    breakpoints: {
        mobile: '480px',
        tablet: '768px',
        laptop: '1024px',
        desktop: '1280px',
    },
    spacing: {
        none: '0',
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '2rem',
        xl: '4rem',
        xxl: '6rem',
    },
    radii: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '20px',
        pill: '50px',
        circular: '50%',
    },
    shadows: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 6px rgba(0,0,0,0.1)',
        lg: '0 10px 15px rgba(0,0,0,0.15)',
    },
    zIndices: {
        dropdown: 1000,
        sticky: 1020,
        modal: 1050,
        popover: 1060,
        tooltip: 1070,
    }
};
