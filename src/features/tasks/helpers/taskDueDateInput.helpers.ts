// Converte entre o valor de um <input type="date"> (YYYY-MM-DD, local) e o
// ISO 8601 completo que o backend exige (RDN Tasks §6: dueDate sempre
// z.string().datetime() ou null). Due date é tratado como "até o fim desse
// dia" — não expomos hora no formulário, só a data.
export function toDateInputValue(iso?: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function fromDateInputValue(value: string): string | null {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day, 23, 59, 59, 999);
  return date.toISOString();
}
