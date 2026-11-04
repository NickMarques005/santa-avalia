import type { ProfileEventStatus } from "../types/profile.types";
import { getEventStatusDisplay, type EventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";

/** Nota na escala 0–10 com 1 casa e vírgula: 8.2 → "8,2". */
export const formatScore = (score: number): string =>
  score.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** "80" para 12 de 15; 0 quando não há nada designado. */
export const toPercent = (done: number, total: number): number => (total > 0 ? Math.round((done / total) * 100) : 0);

/** O perfil usa o status público, em que encerrado e concluído viram `completed`: aqui valem como "Encerrado". */
export const getProfileEventStatusDisplay = (status: ProfileEventStatus): EventStatusDisplay =>
  getEventStatusDisplay(status === "completed" ? "closed" : status);

export const pluralize = (count: number, singular: string, plural: string): string =>
  `${count} ${count === 1 ? singular : plural}`;
