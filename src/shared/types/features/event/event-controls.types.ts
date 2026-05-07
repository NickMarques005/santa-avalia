import { PublicEventStatus } from "./event.item.types";

// Tipos genéricos reutilizáveis

export type EventStatusFilter = PublicEventStatus | "all";

export type EventSortType =
  | "dateAsc"
  | "dateDesc"
  | "nameAsc"
  | "nameDesc"
  | "members";
