import { z } from "zod";
import { localSchema } from "./layers/localLayerSchema";
import { periodSchema } from "./layers/periodLayerSchema";
import { basicInfoSchema } from "./layers/basicInfoLayerSchema";
import { membersCreateSchema } from "./layers/membersLayerSchema";
import { disciplineCreateSchema } from "./layers/disciplineLayerSchema";
import { simpleProjectSchema } from "./layers/projectLayerSchema";
import { simpleSettingsSchema } from "./layers/simpleSettingsLayerSchema";

export const createEventSchema = z
  .object({})
  .merge(basicInfoSchema)
  .merge(localSchema)
  .merge(membersCreateSchema)
  .extend({
    period: periodSchema,
    disciplines: z.array(disciplineCreateSchema).optional(),
    projects: z.array(simpleProjectSchema).optional(),
    settings: simpleSettingsSchema.optional(),
  });

// Tipagem inferida do schema — usada no form (RHF) e como payload de criação
export type CreateEventFormValues = z.infer<typeof createEventSchema>;
export type CreateEventSchemaType = typeof createEventSchema;
