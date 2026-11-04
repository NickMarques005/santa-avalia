export type GradeTone = "high" | "medium" | "low" | "none";

// Limiares: ≥70 % verde, 50–69,9 % âmbar, <50 % vermelho, sem nota = neutro. Usa o PERCENTUAL (escala-independente:
// 7 de 10 e 70 de 100 têm o mesmo tom); sem percentual cai na nota assumindo a escala 0–10.
export function getGradeTone(
  grade: number | null | undefined,
  status: string,
  percentage?: number | null,
): GradeTone {
  if (status !== "completed") return "none";
  const pct = percentage ?? (grade == null ? null : grade * 10);
  if (pct == null) return "none";
  if (pct >= 70) return "high";
  if (pct >= 50) return "medium";
  return "low";
}

export const gradeToneColors: Record<GradeTone, { bg: string; text: string }> =
  {
    high: { bg: "#daffe2", text: "#20c078" },
    medium: { bg: "#fff3da", text: "#c07020" },
    low: { bg: "#ffdae0", text: "#b91c1c" },
    none: { bg: "#f3f4f6", text: "#6b7280" },
  };
