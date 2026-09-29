import { z } from "zod";

// Espelha SlotMeta (src/shared/types/features/period/period.types.ts) — sem
// locationId/id/extra (campos mortos, cortados no RDN de normalização de
// meta) e locationName renomeado para location (texto livre, não há
// entidade de Local no sistema). .nullable() se mantém pra tolerar null
// vindo de forms/estado intermediário — o backend nunca devolve null (omite
// a chave quando vazia), mas aceita null como "limpar o campo" na entrada.
const slotMetaSchema = z
  .object({
    title: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    location: z.string().nullable().optional(),
    isVirtual: z.boolean().nullable().optional(),
  })
  .nullable()
  .optional();

// Base do slot — espelha BaseSlot exatamente (inclui os campos que o form ainda
// não expõe UI dedicada: timezone/effectiveStartDate/effectiveEndDate/interval/
// excludedDates/includedDates continuam pass-through se já vierem do backend).
const baseSlot = z.object({
  id: z.string(),
  startTime: z.string(), // "HH:mm"
  endTime: z.string(),
  timezone: z.string().nullable().optional(),
  effectiveStartDate: z.string().nullable().optional(),
  effectiveEndDate: z.string().nullable().optional(),
  interval: z.number().nullable().optional(),
  excludedDates: z.array(z.string()).nullable().optional(),
  includedDates: z.array(z.string()).nullable().optional(),
  meta: slotMetaSchema,
});

const singleSlot = baseSlot.extend({
  recurrence: z.literal("single"),
  date: z.string(), // YYYY-MM-DD
});
const dailySlot = baseSlot.extend({
  recurrence: z.literal("daily"),
  weekdays: z.array(z.number()).nullable().optional(),
});
const weeklySlot = baseSlot.extend({
  recurrence: z.literal("weekly"),
  // Sem .min(1) de propósito: espelha periodLayerSchema (create) — dias vazios
  // já são cobertos como warning não-bloqueante em eventPeriodValidation.ts,
  // exigir aqui via zod bloqueava o submit de eventos que passaram pelo create
  // com essa combinação (o resolver valida o form inteiro em toda tentativa).
  weekdays: z.array(z.number()), // obrigatório para weekly
});

export const editEventSlotSchema = z.discriminatedUnion("recurrence", [
  singleSlot,
  dailySlot,
  weeklySlot,
]);

// Espelha EventPeriod.meta — sem defaultLocationId/extra (campos mortos,
// cortados no RDN de normalização de meta), com defaultLocation (texto
// livre) no lugar.
const editPeriodMetaSchema = z
  .object({
    name: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    defaultLocation: z.string().nullable().optional(),
  })
  .nullable()
  .optional();

const dateRefine = (s: string | null | undefined) =>
  s === null || s === undefined || s === "" || !isNaN(Date.parse(String(s)));

export const editPeriodSchemaBase = z.object({
  id: z.string().nullable().optional(),
  startDate: z
    .string()
    .nullable()
    .optional()
    .refine(dateRefine, { message: "Data de início inválida" }),
  endDate: z
    .string()
    .nullable()
    .optional()
    .refine(dateRefine, { message: "Data de fim inválida" }),
  timezone: z.string().nullable().optional(),
  // slots fica só .optional().default([]) (sem .nullable()) de propósito:
  // useFieldArray/EventPeriodFormSection iteram esse array direto — o mapper
  // (mapEventToEditFormValues) já normaliza null -> [] antes de chegar aqui,
  // então um null nunca deveria sobreviver até o parse.
  slots: z.array(editEventSlotSchema).optional().default([]),
  excludedDates: z.array(z.string()).nullable().optional(),
  meta: editPeriodMetaSchema,
});

export const editPeriodSchema = editPeriodSchemaBase.superRefine((data, ctx) => {
  if (!data.startDate || data.startDate === "") return; // sem startDate -> nada a checar
  const s = Date.parse(data.startDate);
  const e = data.endDate ? Date.parse(data.endDate) : NaN;

  if (!isNaN(s) && !isNaN(e) && s > e) {
    ctx.addIssue({
      path: ["endDate"],
      code: z.ZodIssueCode.custom,
      message: "Data de fim deve ser igual ou posterior à data de início",
    });
  }

  data.slots.forEach((slot, idx) => {
    if (slot.recurrence !== "daily") return;
    const effStart = slot.effectiveStartDate
      ? Date.parse(slot.effectiveStartDate)
      : NaN;
    const effEnd = slot.effectiveEndDate
      ? Date.parse(slot.effectiveEndDate)
      : NaN;

    if (!isNaN(effStart) && !isNaN(effEnd) && effStart > effEnd) {
      ctx.addIssue({
        path: ["slots", idx, "effectiveEndDate"],
        code: z.ZodIssueCode.custom,
        message: "Vigência final deve ser igual ou posterior à vigência inicial",
      });
    }
    if (!isNaN(effStart) && !isNaN(s) && effStart < s) {
      ctx.addIssue({
        path: ["slots", idx, "effectiveStartDate"],
        code: z.ZodIssueCode.custom,
        message: "Vigência inicial não pode ser anterior ao início do período",
      });
    }
    if (!isNaN(effEnd) && !isNaN(e) && effEnd > e) {
      ctx.addIssue({
        path: ["slots", idx, "effectiveEndDate"],
        code: z.ZodIssueCode.custom,
        message: "Vigência final não pode ser posterior ao fim do período",
      });
    }
  });
});

export type EditPeriodSchemaBase = z.infer<typeof editPeriodSchemaBase>;
export type EditPeriodSchema = z.infer<typeof editPeriodSchema>;
export type EditEventSlot = z.infer<typeof editEventSlotSchema>;
