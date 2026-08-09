
// Avaliador vinculado a um FormAssignment específico (não ao Form em si —
// o mesmo formulário pode ter avaliadores diferentes em projetos diferentes,

import { EventRole } from "../../events/types/event.structure.types";

// e cada um pode ter seu próprio horário marcado).
export interface FormAssignedEvaluator {
  userId: string;
  name: string;
  avatarUrl?: string;
  role: EventRole;

  // Horário marcado para ESSE avaliador avaliar/apresentar nesse vínculo
  // form×projeto. Editável enquanto o projeto não publicou; na publicação
  // do evento é copiado como snapshot para Evaluation.scheduledAt (a partir
  // daí Evaluation é a fonte de verdade do que de fato foi agendado/ocorrido).
  scheduledAt?: string | null;
}