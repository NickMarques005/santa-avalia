// Item enxuto de GET /events/me/live (widget global de "eventos em andamento" das sidebars),
// já mapeado por useGetMyLiveEvents (imageUrl → image).
import type { AvatarGroupMember } from "@/shared/types/components/avatar.types";

export interface LiveEventCompactItem {
  id: string;
  slug: string;
  name: string;
  status: "upcoming" | "in_progress" | "closed" | "completed" | "cancelled";
  description?: string;
  // Sem imagem, o card renderiza o placeholder
  image?: string;
  // Fim vigente do evento (ISO, já com prorrogação) — base do "Termina em…" dos banners
  endsAt?: string;
  memberCount: number;
  // quantos estão online agora (presença) — ausente se o backend não conseguiu ler a presença
  activeCount?: number;
  // Usados pelo card da área pública (botão "Em andamento" do header); ausentes no widget do app.
  // Prévia de projetos para o AvatarGroup + total real para o "+N".
  projects?: AvatarGroupMember[];
  projectCount?: number;
  // false esconde "Participar" (visitante / não membro). Ausente = pode participar.
  canParticipate?: boolean;
  // Destino de "Visualizar". Ausente = detalhe do app.
  viewPath?: string;
}
