import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type { EventLocation } from "../../../shared/types/event/event.structure.types";
import type { PublicEventStatus } from "../../../shared/types/event/event.item.types";

// Contrato da API pública de eventos (`GET /api/public/events/**`, backend `domains/public`).
// Fonte única dos tipos públicos de evento (os tipos de mock antigos foram removidos).

/** Item de lista, landing e cards. `id` é só chave estável; a identidade pública é o `slug`. */
export interface PublicEventItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string | null;
  imageUrl: string | null;
  status: PublicEventStatus;
  /** ISO-8601 UTC (sempre datetime). */
  startDate: string | null;
  /** ISO-8601 UTC; já considera prorrogação. */
  endDate: string | null;
  locationName: string | null;
  /** Equipe do evento. */
  memberCount: number;
  /** 0 quando o organizador escondeu os projetos (`display.showProjects`). */
  projectCount: number;
}

/** Pessoa exibível (organizador/membro) — nunca e-mail, uid, papel ou RA. */
export interface PublicPerson {
  id: string;
  name: string;
  username: string | null;
  avatarUrl: string | null;
}

/** O backend esconde o conteúdo conforme o evento configurou; o front esconde as abas por estes flags. */
export interface PublicEventDisplay {
  showProjects: boolean;
  showDisciplines: boolean;
  showMembers: boolean;
}

export interface PublicEventDetails extends PublicEventItem {
  /** Slug vigente. Diferente do da URL ⇒ `navigate(replace)` (SPA não segue redirect de slug antigo). */
  canonicalSlug: string;
  description: string | null;
  /** Slots completos; `expandPeriodSlots` continua no cliente. */
  period: EventPeriod | null;
  /** `null` quando o evento não foi prorrogado. */
  extension: PublicEventExtension | null;
  location: EventLocation | null;
  /** `[]` quando `display.showMembers = false`. */
  organizers: PublicPerson[];
  /** Prévia (organizadores primeiro, máx. 8); `[]` quando `display.showMembers = false`. */
  members: PublicPerson[];
  /** 0 quando `display.showDisciplines = false`. */
  disciplineCount: number;
  /** Sempre `[]` por enquanto (evento ainda não tem tags). */
  tags: string[];
  display: PublicEventDisplay;
  /** Resultados (Fase 6): `published` só com o evento encerrado e os resultados liberados pelo organizador. */
  results: PublicEventResults;
}

/** Prorrogação do fim do evento; `days` = datas (YYYY-MM-DD, fuso do evento) que só existem por causa dela. */
export interface PublicEventExtension {
  /** ISO-8601 UTC — o fim original. */
  previousEndAt: string;
  /** ISO-8601 UTC — o fim prorrogado. */
  newEndAt: string;
  days: string[];
}

export interface PublicEventResults {
  published: boolean;
  /** ISO-8601 UTC; `null` quando não publicados. */
  publishedAt: string | null;
}

/** Opção do combobox de eventos de `/projetos/todos` (só eventos com projeto público). */
export interface PublicEventOption {
  slug: string;
  name: string;
  imageUrl: string | null;
}

/** Prévia de projeto público (AvatarGroup dos cards) — nunca grupo, e-mail ou nota. */
export interface PublicProjectPreview {
  id: string;
  name: string;
  avatarUrl: string | null;
}

/** Item de `GET /public/events/live` (botão "Em andamento" do header). `projectsPreview` é [] se o organizador escondeu os projetos. */
export interface PublicLiveEventItem extends PublicEventItem {
  projectsPreview: PublicProjectPreview[];
}

/** Card do hero da landing: até 3 membros para o grupo de avatares (vazio quando o evento esconde membros). */
export interface PublicEventHeroItem extends PublicEventItem {
  memberPreview: PublicPerson[];
}

/** `data` de `GET /public/events/landing` (caps 10/12/16). */
export interface PublicEventsLanding {
  inProgress: PublicEventHeroItem[];
  /** Os primeiros vão para o hero (por isso a prévia de membros); o resto, para o carrossel. */
  upcoming: PublicEventHeroItem[];
  recent: PublicEventItem[];
}

export interface PublicDisciplineItem {
  id: string;
  name: string;
  description: string | null;
  avatarUrl: string | null;
}
