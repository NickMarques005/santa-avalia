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
  isMobileLargeOrLarger: boolean;
  isTabletLargeOrLarger: boolean;
  isDesktopLargeOrLarger: boolean;
  isMobileDown: boolean;
  isMobileSmallDown: boolean;
  isMobileMediumDown: boolean;
  isMobileLargeDown: boolean;
  isTabletSmallDown: boolean;
  isTabletDown: boolean;
  isTabletLargeDown: boolean;
  isLaptopDown: boolean;
  isLaptopLargeDown: boolean;
  isDesktopDown: boolean;
  isDesktopLargeDown: boolean;
  isBetween: (from: AppBreakpoint, to: AppBreakpoint) => boolean;
}

/** Converte "123px" -> 123 com fallback seguro */
const parsePx = (value: string) => {
  const n = parseInt(String(value).replace(/[^0-9]/g, ""), 10);
  return Number.isNaN(n) ? 0 : n;
};

/** Ordena breakpoints do menor para o maior e retorna array [key, px] */
const sortedBreakpoints = Object.entries(breakpoints)
  .map(([key, value]) => [key as AppBreakpoint, parsePx(value)] as [AppBreakpoint, number])
  .sort((a, b) => a[1] - b[1]);

/** Dado width retorna o breakpoint atual (faixa [min, nextMin)) */
const getBreakpoint = (width: number): AppBreakpoint => {
  for (let i = 0; i < sortedBreakpoints.length; i++) {
    const [key, minWidth] = sortedBreakpoints[i];
    const next = sortedBreakpoints[i + 1];
    const nextMin = next ? next[1] : Infinity;
    if (width >= minWidth && width < nextMin) {
      return key;
    }
  }
  return sortedBreakpoints[0][0];
};

export const useResponsiveStandalone = (): BreakpointInfo => {
  const initialWidth = typeof window !== "undefined" ? window.innerWidth : 0;
  const [width, setWidth] = useState<number>(initialWidth);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // garante estado correto logo no mount
    setWidth(window.innerWidth);

    let rafId = 0;
    const handleResize = () => {
      // throttle via rAF para evitar flood em resize contínuo
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setWidth(window.innerWidth);
        rafId = 0;
      });
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const current = getBreakpoint(width);

  const group = {
    isMobile: ["mobileSmall", "mobileMedium", "mobile", "mobileLarge"].includes(current),
    isTablet: ["tabletSmall", "tablet", "tabletLarge"].includes(current),
    isLaptop: ["laptop", "laptopLarge"].includes(current),
    isDesktop: ["desktop", "desktopLarge"].includes(current),
  };

  const px = (key: AppBreakpoint) => parsePx(breakpoints[key]);

  return {
    current,
    ...group,

    isMobileOrTablet: width <= px("tabletLarge"),
    isTabletOrLarger: width >= px("tabletSmall"),
    isLaptopOrLarger: width >= px("laptop"),
    isDesktopOrLarger: width >= px("desktop"),
    isMobileLargeOrLarger: width >= px("mobileLarge"),
    isTabletLargeOrLarger: width >= px("tabletLarge"),
    isDesktopLargeOrLarger: width >= px("desktopLarge"),

    isMobileDown: width <= px("mobile"),
    isMobileSmallDown: width <= px("mobileSmall"),
    isMobileMediumDown: width <= px("mobileMedium"), // NOVO
    isMobileLargeDown: width <= px("mobileLarge"),
    isTabletSmallDown: width <= px("tabletSmall"),
    isTabletDown: width <= px("tablet"),
    isTabletLargeDown: width <= px("tabletLarge"),
    isLaptopDown: width <= px("laptop"),
    isLaptopLargeDown: width <= px("laptopLarge"),
    isDesktopDown: width <= px("desktop"),
    isDesktopLargeDown: width <= px("desktopLarge"),

    isBetween: (from, to) => {
      const fromPx = px(from);
      const toPx = px(to);
      return width >= fromPx && width <= toPx;
    },
  };
};

export default useResponsiveStandalone;