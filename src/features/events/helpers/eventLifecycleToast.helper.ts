import type { EventLifecycleSubType } from "@/features/events/types/event.update.types";

// Toast por subtype de ciclo de vida (Fase 1.B) — compartilhado entre o socket da edição
// (EditEventSocketProvider) e o do live (CurrentEventLiveSocketProvider). Antes qualquer subtype
// ≠ "archived" virava "desarquivado por outro membro", o que estava errado para publish/unpublish/started/…
// `deleted` é tratado à parte (redireciona) e nunca chega aqui.
// `isSystem`: a transição veio do agendador (started/completed automáticos), não de um membro.
export function getLifecycleToastMessage(subType: EventLifecycleSubType, isSystem: boolean): string | null {
  switch (subType) {
    case "archived":
      return "O evento foi arquivado por outro membro.";
    case "unarchived":
      return "O evento foi desarquivado por outro membro.";
    case "published":
      return "O evento foi publicado por outro membro.";
    case "unpublished":
      return "O evento foi despublicado por outro membro.";
    case "started":
      // Sem toast: o início aparece como popup (EventStartedPopup), disparado pelo aviso persistente do evento.
      return null;
    case "closed":
      return isSystem ? "O evento foi encerrado." : "O evento foi encerrado por outro membro.";
    case "completed":
      return "O evento foi concluído: todas as tarefas principais foram cumpridas.";
    case "cancelled":
      return "O evento foi cancelado por outro membro.";
    case "reopened":
      return "O cancelamento foi retirado por outro membro: o evento voltou a ser rascunho.";
    case "extended":
      return "O prazo do evento foi estendido por outro membro.";
    case "rescheduled":
      return "O período do evento foi reagendado por outro membro.";
    case "results_published":
      return "Os resultados do evento foram publicados por outro membro.";
    case "results_unpublished":
      return "A publicação dos resultados foi retirada por outro membro.";
    default:
      return null;
  }
}
