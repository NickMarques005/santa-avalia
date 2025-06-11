import { breakpoints } from "@/shared/styles/utils/breakpoints";
import { useEffect, useState } from "react";

/**
 * Hook que auxilia na especificação do tamanho das telas da aplicação
 */

type Breakpoint = "xs" | "sm" | "md" | "lg" | "xl";

const parsePx = (value: string) => parseInt(value.replace("px", ""), 10);

const numericBreakpoints = {
    xs: parsePx(breakpoints.xs),
    sm: parsePx(breakpoints.sm),
    md: parsePx(breakpoints.md),
    lg: parsePx(breakpoints.lg),
    xl: parsePx(breakpoints.xl),
};

const getBreakpoint = (width: number): Breakpoint => {
    if (width <= numericBreakpoints.xs) return "xs";
    if (width <= numericBreakpoints.sm) return "sm";
    if (width <= numericBreakpoints.md) return "md";
    if (width <= numericBreakpoints.lg) return "lg";
    return "xl";
};

export const useBreakpoint = (): Breakpoint => {
    const [breakpoint, setBreakpoint] = useState<Breakpoint>(getBreakpoint(window.innerWidth));

    useEffect(() => {
        const handleResize = () => {
            setBreakpoint(getBreakpoint(window.innerWidth));
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return breakpoint;
};
