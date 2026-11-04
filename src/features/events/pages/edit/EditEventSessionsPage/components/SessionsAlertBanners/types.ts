export interface SessionsAlertBannersProps {
  emptySessionsCount: number;
  unassignedCount: number;
  sessionMode: "assigned" | "free";
  // Sessões desatualizadas (data/horário do período mudou e a sessão antiga
  // tinha dados ou itens designados) — contagem do evento inteiro.
  outdatedCount: number;
  // true enquanto a lista está filtrada só nas desatualizadas.
  isShowingOutdatedOnly: boolean;
  onToggleOutdatedOnly: () => void;
}
