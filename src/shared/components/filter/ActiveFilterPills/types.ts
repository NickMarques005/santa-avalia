import type { BasePillCardProps } from "@/shared/components/display/card/_base/BasePillCard/types";

export interface ActiveFilterPill extends BasePillCardProps {
  /** Chave estável do filtro (key do React). */
  id: string;
}

export interface ActiveFilterPillsProps {
  filters: ActiveFilterPill[];
  className?: string;
}
