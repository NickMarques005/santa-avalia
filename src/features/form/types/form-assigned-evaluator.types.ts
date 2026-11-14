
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

  // Peso desse avaliador na consolidação de notas entre avaliadores
  // (ConsolidationMethod "weightedMean"). Não confundir com
  // FormAssignment.relativeWeight, que é o peso do vínculo form×projeto,
  // não do avaliador dentro do vínculo (RDN-4 §2.2).
  consolidationWeight?: number;

  // Avaliador externo (magic link): linha extra do live, fora dos avaliadores configurados — sem perfil/avatar/horário.
  isExternal?: boolean;
  // Avaliou por convite com a própria conta: também linha extra (bônus), mas com perfil (userId real).
  isInvited?: boolean;
}