export interface EvaluationStatusColor {
  text: string;
  bg: string;
}

export const evaluationStatusColors: Record<string, EvaluationStatusColor> = {
  scheduled: { text: "#4338ca", bg: "#e0e7ff" },
  available: { text: "#1d4ed8", bg: "#dbeafe" },
  in_progress: { text: "#92400e", bg: "#fef3c7" },
  paused: { text: "#6d28d9", bg: "#ede9fe" },
  completed: { text: "#065f46", bg: "#d1fae5" },
  not_evaluated: { text: "#374151", bg: "#f3f4f6" },
  no_show: { text: "#374151", bg: "#f3f4f6" },
};
