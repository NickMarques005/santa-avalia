import { PublicEventStatus } from "./event.item.types";

// Tipos genéricos reutilizáveis

export type PublicEventStatusFilter = PublicEventStatus | "all";

export type PublicationStatusFilter = "all" | "published" | "draft";

// `eventDate` = padrão da API pública: em andamento → próximos (o mais perto primeiro) → encerrados.
export type EventSortType =
  | "eventDate"
  | "dateAsc"
  | "dateDesc"
  | "nameAsc"
  | "nameDesc"
  | "members";
