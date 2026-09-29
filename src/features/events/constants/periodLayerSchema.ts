import { z } from "zod";

// Espelha SlotMeta (src/shared/types/features/period/period.types.ts) — mesmo
// schema usado no fluxo de edição (editPeriodLayerSchema.ts), replicado aqui
// porque o fluxo de criação descartava esses campos silenciosamente (bug
// pré-existente, corrigido junto com o ajuste de effectiveStartDate/
// effectiveEndDate).
const slotMetaSchema = z
  .object({
    title: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    location: z.string().nullable().optional(),
    isVirtual: z.boolean().nullable().optional(),
  })
  .nullable()
  .optional();

// Single / Daily / Weekly slots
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
  weekdays: z.array(z.number()).optional(),
});
const weeklySlot = baseSlot.extend({
  recurrence: z.literal("weekly"),
  weekdays: z.array(z.number()), // obrigatório para weekly
});

export const eventSlotSchema = z.discriminatedUnion("recurrence", [
  singleSlot, dailySlot, weeklySlot,
]);

/** period */
export const periodSchemaBase = z.object({
  startDate: z.string().nullable().optional().refine(
    (s) => s === null || s === undefined || s === "" || !isNaN(Date.parse(String(s))),
    { message: "Data de início inválida" }
  ),
  endDate: z.string().nullable().optional().refine(
    (s) => s === null || s === undefined || s === "" || !isNaN(Date.parse(String(s))),
    { message: "Data de fim inválida" }
  ),
  slots: z.array(eventSlotSchema).default([]),
});

export const periodSchema = periodSchemaBase.superRefine((data, ctx) => {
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

export type PeriodSchemaBase = z.infer<typeof periodSchemaBase>;
export type PeriodSchema = z.infer<typeof periodSchema>;
