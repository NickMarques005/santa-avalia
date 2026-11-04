import type { PublicEventItem } from "@/features/events/types/event.public.types";
import type { PublicProjectItem } from "@/features/projects/types/project.public.types";

// Contrato de GET /api/public/search — grupos já limitados no backend.
export interface PublicSearchResult {
  events: PublicEventItem[];
  projects: PublicProjectItem[];
}
