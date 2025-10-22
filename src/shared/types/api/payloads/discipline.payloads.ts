
// Criar Evento Payload
export interface Discipline_CreateEvent_Payload {
  id?: string;
  name: string;
  description?: string;
  isTemplate?: boolean;
}