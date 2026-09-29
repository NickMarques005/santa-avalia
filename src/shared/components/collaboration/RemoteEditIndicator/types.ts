import type { CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";

export interface RemoteEditIndicatorProps<
  TTargetType extends string = string,
  TField extends string = string,
> {
  // Já filtrado pelo chamador pro campo específico (ex: só entries com
  // field === "title") — este componente não sabe nada sobre campos.
  entries: CollaborationEntry<TTargetType, TField>[];
  className?: string;
}
