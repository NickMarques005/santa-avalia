import { TabOption } from "@/shared/types/components/tab.types";

export type UnderlineTabsBarProps<T extends string> = {
  tabs: TabOption<T>[];
  activeTab: T;
  onTabChange: (value: T) => void;
  // Rótulo da lista de abas para leitores de tela.
  ariaLabel?: string;
  className?: string;
};
