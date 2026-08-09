import { z } from "zod";
import { localSchema } from "./localLayerSchema";
import { periodSchema } from "./periodLayerSchema";
import { basicInfoSchema } from "./basicInfoLayerSchema";
import { membersCreateSchema } from "./membersLayerSchema";
import { disciplineCreateSchema } from "./disciplineLayerSchema";
import { simpleProjectSchema } from "./projectLayerSchema";
import { simpleSettingsSchema } from "./simpleSettingsLayerSchema";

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
