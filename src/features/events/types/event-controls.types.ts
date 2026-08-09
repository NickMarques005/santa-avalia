import { PublicEventStatus } from "./event.item.types";

// Tipos genéricos reutilizáveis

export type PublicEventStatusFilter = PublicEventStatus | "all";

export type PublicationStatusFilter = "all" | "published" | "draft";

export type EventSortType =
  | "dateAsc"
  | "dateDesc"
  | "nameAsc"
  | "nameDesc"
  | "members";
