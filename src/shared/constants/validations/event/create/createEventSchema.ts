import { z } from "zod";
import { localSchema } from "./layers/localLayerSchema";
import { periodSchemaBase } from "./layers/periodLayerSchema";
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
    period: periodSchemaBase,
    disciplines: z.array(disciplineCreateSchema).optional(),
    projects: z.array(simpleProjectSchema).optional(),
    settings: simpleSettingsSchema.optional(),
  });

export type CreateEventFormValues = z.infer<typeof createEventSchema>;
export type CreateEventSchemaType = typeof createEventSchema;
