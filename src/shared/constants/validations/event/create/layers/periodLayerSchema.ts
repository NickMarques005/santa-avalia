import { z } from "zod";

// Single / Daily / Weekly slots
const baseSlot = z.object({
  id: z.string().optional(),
  startTime: z.string(), // "HH:mm" - você pode adicionar refine
  endTime: z.string(),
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
  slots: z.array(eventSlotSchema).optional(),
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
});

export type PeriodSchemaBase = z.infer<typeof periodSchemaBase>;
export type PeriodSchema = z.infer<typeof periodSchema>;