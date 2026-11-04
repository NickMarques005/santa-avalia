import type React from "react";
import type { EventCompactResourceType } from "@/features/events/types/event.compact.resources.types";

// Os recursos do resumo que têm listagem completa (GET events/:id/view/resources/:type).
export type ResourceType = EventCompactResourceType;

// Item já "achatado" pro resumo: o mesmo shape alimenta os pills do card e as
// linhas do painel de listagem.
export interface PillItem {
  id: string;
  label: string;
  avatarUrl?: string | null;
  avatarNode?: React.ReactNode;
}
