import type { ReactNode } from "react";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface EventJourneySectionProps {
  event: AcademicEvent;
  // Progresso do checklist do evento (0-100) e a contagem que o originou. `null` = ainda
  // sem dado (carregando/erro): o anel mostra "—" em vez de um 0% falso.
  progress: number | null;
  completedTasks: number;
  totalTasks: number;
  // Tarefas do checklist que ainda faltam — depois do encerramento aparecem como pendências do evento
  pendingTaskLabels: string[];
  // Coluna lateral ("Próxima ação"). Fica ao lado da jornada em telas largas e
  // desce pra baixo dela quando o card estreita.
  aside?: ReactNode;
}

export type JourneyCountdownTone = "info" | "success" | "warning" | "danger" | "neutral";

export interface JourneyCountdownInfo {
  title: string;
  subtitle: string | null;
  tone: JourneyCountdownTone;
}
