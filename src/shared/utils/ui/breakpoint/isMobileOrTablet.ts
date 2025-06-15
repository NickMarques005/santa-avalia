import { AppBreakpoint } from "@/shared/hooks/ui/useBreakpoint";

export const isMobileOrTablet = (bp: AppBreakpoint) =>
    [
        "mobileSmall",
        "mobile",
        "mobileLarge",
        "tabletSmall",
        "tablet"
    ].includes(bp);