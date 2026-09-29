import { TabOption, TabVariant } from "@/shared/types/components/tab.types";

export type BaseTabsBarProps<T extends string> = {
  tabs: TabOption<T>[];
  activeTab: T;
  onTabChange: (value: T) => void;
  variant?: TabVariant;
  compact?: boolean;
  // classe extra no wrapper raiz (o que carrega a borda inferior) — ex: esticar
  // pra 100% da largura
  tabbarWrapperClassName?: string;
  // classe extra na lista de abas dentro do wrapper — ex: limitar largura
  // (max-width) e centralizar sem afetar a borda do wrapper
  tabbarClassName?: string;
};