
export type ActivityPeriodUnit = "day" | "week" | "month" | "semester" | "year";

export const activityPeriodUnitOptions: {
  value: ActivityPeriodUnit;
  label: string;
}[] = [
  { value: "day", label: "Por dia" },
  { value: "week", label: "Por semana" },
  { value: "month", label: "Por mês" },
  { value: "semester", label: "Por semestre" },
  { value: "year", label: "Por ano" },
];