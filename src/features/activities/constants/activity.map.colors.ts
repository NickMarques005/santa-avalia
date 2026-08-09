export interface ActivityColorTint {
  bg: string;
  text: string;
}

export const activityEntityColorMap: Record<string, ActivityColorTint> = {
  project: { bg: "#fce7f3", text: "#db2777" },
  evaluation: { bg: "#fef3c7", text: "#b45309" },
  form: { bg: "#ede9fe", text: "#7c3aed" },
  "form-builder": { bg: "#ede9fe", text: "#7c3aed" },
  report: { bg: "#ffedd5", text: "#c2410c" },
  member: { bg: "#dcfce7", text: "#16a34a" },
  "manage-user": { bg: "#dcfce7", text: "#16a34a" },
  config: { bg: "#f3f4f6", text: "#4b5563" },
  "event-settings": { bg: "#f3f4f6", text: "#4b5563" },
  resource: { bg: "#e0f2fe", text: "#0369a1" },
  task: { bg: "#dcfce7", text: "#15803d" },
  system: { bg: "#e2e8f0", text: "#334155" },
  notification: { bg: "#ffe4e6", text: "#be123c" },
  user: { bg: "#ccfbf1", text: "#0f766e" },
};

export const activityDefaultColorTint: ActivityColorTint = {
  bg: "#f3f4f6",
  text: "#4b5563",
};
