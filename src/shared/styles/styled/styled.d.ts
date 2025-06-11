import 'styled-components';

/**
 * Declaração de tipos para o tema usado pelo styled-components, para suporte à tipagem TypeScript no tema customizado da aplicação.
 */
declare module 'styled-components' {
    export interface DefaultTheme {
        colors: {
            primary: string;
            background: string;
            white: string;
            black: string;
            gray: string;
            secondary: string;
            success: string;
            danger: string;
            warning: string;
            info: string;
            muted: string;
            text: string;
        };
        fonts: {
            body: string;
            heading: string;
            monospace: string;
        };
        breakpoints: {
            mobile: string;
            tablet: string;
            laptop: string;
            desktop: string;
        };
        spacing: {
            none: string;
            xs: string;
            sm: string;
            md: string;
            lg: string;
            xl: string;
            xxl: string;
        };
        radii: {
            sm: string;
            md: string;
            lg: string;
            xl: string;
            pill: string;
            circular: string;
        };
        shadows: {
            sm: string;
            md: string;
            lg: string;
        };
        zIndices: {
            dropdown: number;
            sticky: number;
            modal: number;
            popover: number;
            tooltip: number;
        };
    }
}