import { AppBreakpoint } from "@/shared/styles/utils/breakpoints";
import {
  ResponsiveContextValue,
  useResponsive,
} from "@/app/contexts/global/ui/ResponsiveContext";

type DownFlagKey = Extract<keyof ResponsiveContextValue, `is${string}Down`>;

// Mapa explícito (em vez de montar a chave via template string em runtime)
// pra manter isso type-safe contra mudanças em ResponsiveContextValue.
const DOWN_FLAG_BY_BREAKPOINT: Record<AppBreakpoint, DownFlagKey> = {
  mobileSmall: "isMobileSmallDown",
  mobileMedium: "isMobileMediumDown",
  mobile: "isMobileDown",
  mobileLarge: "isMobileLargeDown",
  tabletSmall: "isTabletSmallDown",
  tablet: "isTabletDown",
  tabletLarge: "isTabletLargeDown",
  laptop: "isLaptopDown",
  laptopLarge: "isLaptopLargeDown",
  desktop: "isDesktopDown",
  desktopLarge: "isDesktopLargeDown",
};

// true quando a largura atual está no breakpoint `bp` ou abaixo dele.
export function useBreakpointDown(bp: AppBreakpoint): boolean {
  const responsive = useResponsive();
  return responsive[DOWN_FLAG_BY_BREAKPOINT[bp]];
}

export default useBreakpointDown;
