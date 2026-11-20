/**
 * Cronômetro de uma avaliação (evento: "Tempo por avaliação"; apresentação: "Tempo por projeto"), iniciado pelo
 * avaliador na tela de avaliar. `elapsedMs` vale no instante em que o cliente recebeu o estado — enquanto `running`,
 * o relógio soma o tempo desde então (sem depender do relógio do servidor).
 */
export interface EvaluationTimer {
  running: boolean;
  elapsedMs: number;
  /** Quem fez a última ação (mantido nas paradas automáticas). */
  updatedBy: string | null;
  updatedAt: string | null;
}

export type EvaluationTimerAction = "start" | "pause" | "reset";
