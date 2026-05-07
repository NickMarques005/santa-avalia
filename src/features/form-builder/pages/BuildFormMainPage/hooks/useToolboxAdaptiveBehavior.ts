import { useMemo } from "react";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

interface UseToolboxAdaptiveBehaviorReturn {
  mode: "sidebar" | "topbar";
  shouldShowSidebar: boolean;
  shouldShowTopBar: boolean;
}

export const useToolboxAdaptiveBehavior = (): UseToolboxAdaptiveBehaviorReturn => {
  const { isTabletSmallDown } = useResponsive();

  const mode = useMemo(() => {
    return isTabletSmallDown ? "topbar" : "sidebar";
  }, [isTabletSmallDown]);

  return {
    mode,
    shouldShowSidebar: mode === "sidebar",
    shouldShowTopBar: mode === "topbar",
  };
};