import { AppBreakpoint } from "@/shared/hooks/ui/useResponsiveStandalone";

export interface ResponsiveContextValue {
  current: AppBreakpoint;
  width: number;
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

export interface ResponsiveProviderProps {
  children: React.ReactNode;
}