export const breakpoints = {
  mobileSmall: "320px",
  mobileMedium: "400px",
  mobile: "480px",
  mobileLarge: "600px",
  tabletSmall: "768px",
  tablet: "900px",
  tabletLarge: "1024px",
  laptop: "1280px",
  laptopLarge: "1440px",
  desktop: "1680px",
  desktopLarge: "1920px",
} as const;

export type AppBreakpoint = keyof typeof breakpoints;