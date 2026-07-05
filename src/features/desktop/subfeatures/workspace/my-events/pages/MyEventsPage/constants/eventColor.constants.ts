// Paleta de cores para eventos no calendário.
// A cor é determinada pelo ID do evento (hash) para ser consistente entre renders.

export interface EventColor {
  bg: string;
  border: string;
  text: string;
  icon: string;
  gradientFrom: string;
  gradientTo: string;
}

const PALETTE: EventColor[] = [
  {
    bg: "#fef2f2",
    border: "#ef4444",
    text: "#991b1b",
    icon: "#dc2626",
    gradientFrom: "#f87171",
    gradientTo: "#b91c1c",
  }, // red
  {
    bg: "#eff6ff",
    border: "#3b82f6",
    text: "#1e40af",
    icon: "#2563eb",
    gradientFrom: "#60a5fa",
    gradientTo: "#1d4ed8",
  }, // blue
  {
    bg: "#f0fdf4",
    border: "#22c55e",
    text: "#166534",
    icon: "#16a34a",
    gradientFrom: "#4ade80",
    gradientTo: "#15803d",
  }, // green
  {
    bg: "#fffbeb",
    border: "#f59e0b",
    text: "#92400e",
    icon: "#d97706",
    gradientFrom: "#fbbf24",
    gradientTo: "#b45309",
  }, // amber
  {
    bg: "#faf5ff",
    border: "#a855f7",
    text: "#6b21a8",
    icon: "#9333ea",
    gradientFrom: "#c084fc",
    gradientTo: "#7e22ce",
  }, // purple
  {
    bg: "#fdf2f8",
    border: "#ec4899",
    text: "#9d174d",
    icon: "#db2777",
    gradientFrom: "#f472b6",
    gradientTo: "#be185d",
  }, // pink
  {
    bg: "#f0fdfa",
    border: "#14b8a6",
    text: "#134e4a",
    icon: "#0d9488",
    gradientFrom: "#2dd4bf",
    gradientTo: "#0f766e",
  }, // teal
  {
    bg: "#fff7ed",
    border: "#f97316",
    text: "#7c2d12",
    icon: "#ea580c",
    gradientFrom: "#fb923c",
    gradientTo: "#c2410c",
  }, // orange
];

export const DRAFT_COLOR: EventColor = {
  bg: "#f9fafb",
  border: "#9ca3af",
  text: "#6b7280",
  icon: "#9ca3af",
  gradientFrom: "#9ca3af",
  gradientTo: "#4b5563",
};

// djb2 hash simples — rápido, sem colisões relevantes para 8 buckets
function hashId(id: string): number {
  let h = 5381;
  for (let i = 0; i < id.length; i++) {
    h = ((h << 5) + h + id.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getEventColor(id: string): EventColor {
  return PALETTE[hashId(id) % PALETTE.length];
}
