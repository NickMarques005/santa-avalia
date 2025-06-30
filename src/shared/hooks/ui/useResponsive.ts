import { useEffect, useState } from "react";
import { breakpoints } from "@/shared/styles/utils/breakpoints";

export type AppBreakpoint = keyof typeof breakpoints;

interface BreakpointInfo {
    current: AppBreakpoint;
    isMobile: boolean;
    isTablet: boolean;
    isLaptop: boolean;
    isDesktop: boolean;
    isMobileOrTablet: boolean;
    isTabletOrLarger: boolean;
    isLaptopOrLarger: boolean;
    isDesktopOrLarger: boolean;
    isBetween: (from: AppBreakpoint, to: AppBreakpoint) => boolean;
};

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

export const useResponsive = (): BreakpointInfo => {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const current = getBreakpoint(width);

    const group = {
        isMobile: [
            "mobileSmall",
            "mobile",
            "mobileLarge",
        ].includes(current),

        isTablet: [
            "tabletSmall",
            "tablet",
            "tabletLarge",
        ].includes(current),

        isLaptop: [
            "laptop",
            "laptopLarge",
        ].includes(current),

        isDesktop: [
            "desktop",
            "desktopLarge",
        ].includes(current),
    };

    return {
        current,
        ...group,
        isMobileOrTablet: group.isMobile || group.isTablet,
        isTabletOrLarger: !group.isMobile,
        isLaptopOrLarger: group.isLaptop || group.isDesktop,
        isDesktopOrLarger: group.isDesktop,
        isBetween: (from, to) => {
            const fromIndex = sortedBreakpoints.findIndex(([k]) => k === from);
            const toIndex = sortedBreakpoints.findIndex(([k]) => k === to);
            const currentIndex = sortedBreakpoints.findIndex(([k]) => k === current);
            return currentIndex >= fromIndex && currentIndex <= toIndex;
        }
    };
};