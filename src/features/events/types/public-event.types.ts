import { EventPeriod } from "../../../shared/types/features/period/period.types";
import { EventLocation } from "./event.structure.types";
import { CompactAppUser } from "../../user/types/user.types";
import { PublicEventItem } from "./event.item.types";

// Tipo completo para a página de detalhes de evento público.

export interface PublicEventDetails extends PublicEventItem {
  // Descrição completa e detalhada do evento.
  description?: string | null;

  // Período completo com slots e horários
  period?: EventPeriod | null;

  // Localização completa com coordenadas
  location?: EventLocation | null;

  // Organizadores compactos (máx. 5 exibidos no AvatarGroup do header)
  organizers?: CompactAppUser[];

  // Amostra de membros/participantes compactos para o AvatarGroup.
  members?: CompactAppUser[];

  // Total de disciplinas vinculadas
  disciplineCount?: number;

  // Tags/categorias do evento (vocabulário controlado)
  tags?: string[];

  // Se o evento está publicado publicamente
  isPublished?: boolean;
}