import AppPaths, { BASE_APP_PATH } from "../appPaths";

const ROOT = AppPaths.EVENTS ?? "eventos";

export const EventPaths = {
  ROOT,
  ID_ROUTE: `${ROOT}/:id`,
  EDIT_PREFIX: "editor",
  LIVE_PREFIX: "em-andamento",
  POST_EVENT_PREFIX: "pos-evento",
} as const;

export type EventPathKey = keyof typeof EventPaths;

/**
 * CompleteEventPaths: caminhos completos com leading slash e com prefixo BASE_APP_PATH
 * - ROOT => "/app/eventos"
 * - ID_ROUTE => "/app/eventos/:id"
 * - EDIT_PREFIX => "/app/eventos/editor"
 * - LIVE_PREFIX => "/app/eventos/em-andamento"
 */
export const CompleteEventPaths: Record<EventPathKey, string> = Object.fromEntries(
  Object.entries(EventPaths).map(([k, v]) => {
    if (k === "ROOT" || k === "ID_ROUTE") {
      return [k, `${BASE_APP_PATH}/${v}`];
    }
    return [k, `${BASE_APP_PATH}/${ROOT}/${v}`];
  })
) as Record<EventPathKey, string>;

export const getEventViewPath = (id: string): string =>
  `${CompleteEventPaths.ROOT}/${id}`;

// URL absoluta (com origin) do evento dentro da área autenticada — usada em
// qualquer lugar que precise do link "de verdade" (copiar, compartilhar), não
// só a rota interna do router. Aponta para a mesma rota autenticada de
// visualização (a rota pública real, por slug, ainda não existe/não busca
// dados reais — ver RDN de slugs).
export const getEventPublicUrl = (id: string): string =>
  `${window.location.origin}${getEventViewPath(id)}`;

export const getEventEditPath = (id: string): string =>
  `${CompleteEventPaths.EDIT_PREFIX}/${id}`;

export const getEventLivePath = (id: string): string =>
  `${CompleteEventPaths.LIVE_PREFIX}/${id}`;

// Evento encerrado/concluído: o live redireciona para cá.
export const getEventPostEventPath = (id: string): string =>
  `${CompleteEventPaths.POST_EVENT_PREFIX}/${id}`;