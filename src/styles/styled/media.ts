import { css, Interpolation } from 'styled-components';
import { theme } from './theme';


/**
 * Cria um objeto 'media' para usar media queries com sintaxe template string
 */
type BreakpointKeys = keyof typeof theme.breakpoints;

type MediaFunction = (
    strings: TemplateStringsArray,
    ...interpolations: Interpolation<any>[] // <– usando `any`
) => ReturnType<typeof css>;

const media = (Object.keys(theme.breakpoints) as BreakpointKeys[]).reduce((acc, key) => {
        acc[key] = (strings, ...interpolations) => css`
        @media (max-width: ${theme.breakpoints[key]}) {
        ${css(strings, ...interpolations)}
        }
    `;
    return acc;
}, {} as Record<BreakpointKeys, MediaFunction>);

export default media;
