import { format, isBefore, parseISO, startOfToday } from "date-fns";
import type { PresentationPeriod } from "@/features/presentations/types/presentation.types";

/** Avatar: o atual (já salvo) ou um upload novo ainda em temp/ — o backend move ao salvar. */
export type PresentationInfoImage = { url: string; imageId: string } | null;

export interface PresentationInfoValues {
  name: string;
  description: string;
  /** "yyyy-MM-dd" do date picker; "" = sem data marcada. */
  startDate: string;
  image: PresentationInfoImage;
}

export const EMPTY_PRESENTATION_INFO: PresentationInfoValues = { name: "", description: "", startDate: "", image: null };

/** Valores do formulário a partir da apresentação salva. */
export const toPresentationInfoValues = (p: {
  name: string;
  description?: string | null;
  period?: PresentationPeriod | null;
  image?: { url?: string | null; imageId?: string | null } | null;
}): PresentationInfoValues => ({
  name: p.name,
  description: p.description ?? "",
  startDate: p.period?.startDate ? format(new Date(p.period.startDate), "yyyy-MM-dd") : "",
  image: p.image?.url && p.image.imageId ? { url: p.image.url, imageId: p.image.imageId } : null,
});

/** Payload da API: a data vira meia-noite local em ISO (o backend exige datetime com offset). */
export const toPresentationInfoPayload = (v: PresentationInfoValues) => ({
  name: v.name.trim(),
  description: v.description.trim() || null,
  period: v.startDate ? { startDate: new Date(`${v.startDate}T00:00:00`).toISOString() } : null,
  image: v.image,
});

/** Data marcada antes de hoje ("yyyy-MM-dd" ou ISO salvo). O dia de hoje não conta como passado. */
export const isPastPresentationDate = (date?: string | null): boolean =>
  !!date && isBefore(parseISO(date), startOfToday());

export const validatePresentationInfo = (v: PresentationInfoValues): string | null =>
  v.name.trim().length < 3 ? "O nome precisa ter ao menos 3 caracteres." : null;
