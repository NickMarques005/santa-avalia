import { AcademicEvent } from "../../../shared/types/event/event.types";

// Agregado consumido pela página de edição do evento. Presença online (quem
// está no evento agora) não faz parte disso — vem de useEventPresence()
// (EditEventSocketContext), que já mantém sua própria assinatura em tempo
// real na room event:{id}.
export interface CurrentEventEditData {
  event: AcademicEvent;
}
