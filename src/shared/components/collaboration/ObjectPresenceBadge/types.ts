import type { CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";

export interface ObjectPresenceBadgeProps<
  TTargetType extends string = string,
  TField extends string = string,
> {
  entries: CollaborationEntry<TTargetType, TField>[];
  className?: string;
  // Customiza o texto do chip (default: "{name} está editando"). Permite
  // domínios com semântica diferente, ex: "{name} está vendo".
  labelRenderer?: (entry: CollaborationEntry<TTargetType, TField>) => string;
}
