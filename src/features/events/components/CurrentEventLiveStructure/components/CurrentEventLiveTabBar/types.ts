import { TabVariant } from "@/shared/types/components/tab.types";

export interface CurrentEventLiveTabBarProps {
  variant: TabVariant;
  // repassadas ao BaseTabsBar — o layout usa pra esticar a borda (wrapper) até
  // 100% e limitar só a barra em si (max-width), sem wrappers extras
  tabbarWrapperClassName?: string;
  tabbarClassName?: string;
}
