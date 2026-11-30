// "dd mês · HH:mm – HH:mm" — usado em qualquer lugar que precise de um
// resumo compacto de data/horário de uma sessão (ex: SessionRowCard).
export function formatSessionTimeLabel(session: { startsAt: string; endsAt: string }): string {
  const start = new Date(session.startsAt);
  const end = new Date(session.endsAt);
  const dateLabel = start.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
  const startLabel = start.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const endLabel = end.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  return `${dateLabel} · ${startLabel} – ${endLabel}`;
}

// Mesmo resumo de formatSessionTimeLabel, com o local resolvido (já
// aplicando a herança de resolveSessionDisplayFields) anexado quando
// existir — usado nos avisos de "projeto agendado" (ProjectDetailHeader/
// FormAssignmentDetailHeader), que precisam de data+hora+local numa linha.
export function formatSessionScheduleLabel(
  session: { startsAt: string; endsAt: string },
  location?: string | null,
): string {
  const timeLabel = formatSessionTimeLabel(session);
  return location ? `${timeLabel} · ${location}` : timeLabel;
}

export default formatSessionTimeLabel;
