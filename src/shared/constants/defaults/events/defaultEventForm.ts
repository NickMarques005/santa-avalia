import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { DefaultEventSettings } from "./defaultEventSettings";

/**
 * Valores default do form para criação de evento.
 */
export const DefaultEventForm: CreateEventFormValues = {
  // basic info
  name: "",
  shortDescription: "",
  imageUrl: null,

  // local
  locationName: null,
  address: null,

  // members
  organizerIds: [],
  memberIds: [],

  // period (start/end vazio = single-day não setado, slots vazio = sem definição de vagas)
  period: {
    startDate: null,
    endDate: null,
    slots: [],
  },

  // extras
  disciplines: [],
  projects: [],

  // settings: aplica defaults
  settings: DefaultEventSettings,
};