export interface EventColorTint {
  bg: string;
  text: string;
}

const EVENT_COLOR_PALETTE: EventColorTint[] = [
  { bg: "#fee2e2", text: "#b91c1c" },
  { bg: "#dbeafe", text: "#1d4ed8" },
  { bg: "#ede9fe", text: "#7c3aed" },
  { bg: "#ffedd5", text: "#c2410c" },
  { bg: "#dcfce7", text: "#15803d" },
  { bg: "#fce7f3", text: "#be185d" },
  { bg: "#e0f2fe", text: "#0369a1" },
];

export function getEventColorTint(eventId: string): EventColorTint {
  const hash = eventId.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return EVENT_COLOR_PALETTE[hash % EVENT_COLOR_PALETTE.length];
}
