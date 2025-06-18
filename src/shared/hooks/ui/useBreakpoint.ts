import { breakpoints } from "@/shared/styles/utils/breakpoints";
import { useEffect, useState } from "react";

/**
 * Hook que retorna o breakpoint atual da tela com base nos valores definidos em breakpoints.ts
 */
export type AppBreakpoint = keyof typeof breakpoints;

const parsePx = (value: string) => parseInt(value.replace("px", ""), 10);

const sortedBreakpoints = Object.entries(breakpoints)
    .map(([key, value]) => [key, parsePx(value)] as [AppBreakpoint, number])
    .sort((a, b) => a[1] - b[1]);

const getBreakpoint = (width: number): AppBreakpoint => {
    let current: AppBreakpoint = sortedBreakpoints[0][0];

    for (const [key, value] of sortedBreakpoints) {
        if (width >= value) {
            current = key;
        } else {
            break;
        }
    }

    return current;
};

export const useBreakpoint = (): AppBreakpoint => {
    const [breakpoint, setBreakpoint] = useState<AppBreakpoint>(() =>
        getBreakpoint(window.innerWidth)
    );

    useEffect(() => {
        const handleResize = () => {
            setBreakpoint(getBreakpoint(window.innerWidth));
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return breakpoint;
};
