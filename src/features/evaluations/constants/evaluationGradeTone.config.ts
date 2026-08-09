export type GradeTone = "high" | "medium" | "low" | "none";

// Limiares: ≥7 verde, 5-6.9 âmbar, <5 vermelho, sem nota = neutro
export function getGradeTone(
  grade: number | undefined,
  status: string,
): GradeTone {
  if (status !== "completed" || grade == null) return "none";
  if (grade >= 7) return "high";
  if (grade >= 5) return "medium";
  return "low";
}

export const gradeToneColors: Record<GradeTone, { bg: string; text: string }> =
  {
    high: { bg: "#daffe2", text: "#20c078" },
    medium: { bg: "#fff3da", text: "#c07020" },
    low: { bg: "#ffdae0", text: "#b91c1c" },
    none: { bg: "#f3f4f6", text: "#6b7280" },
  };
