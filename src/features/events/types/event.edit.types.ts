import { AcademicEvent } from "./event.types";
import { EventViewPresence } from "./event.view.types";

// Agregado consumido pela página de edição do evento.
//
// Duas fontes:
//   event:    GET /events/:slug   - entidade canônica + campos computados (setup, members)
//   presence: socket / polling    - dados real-time (online, projetos, forms em edição)
//

export interface CurrentEventEditData {
  event: AcademicEvent;
  presence?: EventViewPresence | null;
}
