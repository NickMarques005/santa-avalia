// Rótulos de data/hora da seção "Minhas Avaliações" (fuso local do navegador). `now` entra por parâmetro para a tela
// re-renderizar com `useNow` e os testes não dependerem do relógio.
const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

const pad = (n: number) => String(n).padStart(2, "0");
const time = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const dayMonth = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

// -1 ontem · 0 hoje · 1 amanhã · ...
const dayOffset = (d: Date, now: number) => Math.round((startOfDay(d) - startOfDay(new Date(now))) / DAY);

// "Hoje · 16:30" / "Amanhã · 09:20" / "08/10 · 14:00"
export const formatSlot = (iso: string, now: number) => {
  const d = new Date(iso);
  const offset = dayOffset(d, now);
  const day = offset === 0 ? "Hoje" : offset === 1 ? "Amanhã" : dayMonth(d);
  return `${day} · ${time(d)}`;
};

// "ontem às 16:42" / "hoje às 09:10" / "06/10 às 16:42"
export const formatPastMoment = (iso: string, now: number) => {
  const d = new Date(iso);
  const offset = dayOffset(d, now);
  const day = offset === 0 ? "hoje" : offset === -1 ? "ontem" : dayMonth(d);
  return `${day} às ${time(d)}`;
};

// "14:00–16:00"
export const formatWindow = (startsAt: string | null, endsAt: string | null) =>
  startsAt && endsAt ? `${time(new Date(startsAt))}–${time(new Date(endsAt))}` : null;

// "2d 4h" / "3h 20min" / "12min"
export const formatRemaining = (ms: number) => {
  const days = Math.floor(ms / DAY);
  const hours = Math.floor((ms % DAY) / HOUR);
  const minutes = Math.floor((ms % HOUR) / MIN);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${pad(minutes)}min`;
  return `${Math.max(0, minutes)}min`;
};

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

// "2 dias" / "5 horas" / "20 minutos" — maior unidade inteira.
export const formatStartsIn = (ms: number) => {
  if (ms >= DAY) return plural(Math.floor(ms / DAY), "dia", "dias");
  if (ms >= HOUR) return plural(Math.floor(ms / HOUR), "hora", "horas");
  return plural(Math.max(1, Math.floor(ms / MIN)), "minuto", "minutos");
};

// "OUT" / "SEX" — Intl devolve "out." / "sex.", sem o ponto e em caixa alta para o bloco de data.
const shortLabel = (d: Date, opts: Intl.DateTimeFormatOptions) =>
  d.toLocaleDateString("pt-BR", opts).replace(".", "").toUpperCase();
export const formatMonthShort = (iso: string) => shortLabel(new Date(iso), { month: "short" });
export const formatWeekdayShort = (iso: string) => shortLabel(new Date(iso), { weekday: "short" });
export const formatDayOfMonth = (iso: string) => pad(new Date(iso).getDate());
export const formatClock = (iso: string) => time(new Date(iso));

// "hoje" / "amanhã" / "em 3 dias" / "08/10" (além de uma semana)
export const formatRelativeDay = (iso: string, now: number) => {
  const d = new Date(iso);
  const offset = dayOffset(d, now);
  if (offset <= 0) return "hoje";
  if (offset === 1) return "amanhã";
  return offset <= 7 ? `em ${offset} dias` : dayMonth(d);
};

// "08/10"
export const formatDayMonth = (iso: string) => dayMonth(new Date(iso));
