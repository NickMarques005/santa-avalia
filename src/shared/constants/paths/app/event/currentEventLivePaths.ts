import { EventPaths, CompleteEventPaths } from "./eventPaths";

const LIVE_ROUTE = EventPaths.LIVE_PREFIX;
const ID_LIVE_ROOT = `${LIVE_ROUTE}/:id`;

// ROOT ("em-andamento/:id") só redireciona para DASHBOARD ("geral"). Não há sub-rota de relatórios: com o evento
// encerrado a página de pós-evento substitui o live por inteiro (e é lá que se geram relatórios), e a lista de
// relatórios do evento mora em Recursos → Relatórios (modo edição).
// Os paths com parâmetro (*_DETAIL) são templates: :id é preenchido pelo
// useEventNavigation; :sessionId/:projectId ficam a cargo de quem navega.
export const CurrentEventLiveSubPaths = {
  DASHBOARD: "geral",
  SESSIONS: "sessoes",
  PROJECTS: "projetos",
  PROJECT_DETAIL: "projetos/:projectId",
  EVALUATIONS: "avaliacoes",
  EVALUATIONS_MINE: "avaliacoes/minhas",
  SETTINGS: "configuracoes",
} as const;

export const CurrentEventLivePaths = {
  LIVE_ROUTE,
  ROOT: ID_LIVE_ROOT,
  ...CurrentEventLiveSubPaths,
} as const;

type Key = keyof typeof CurrentEventLivePaths;

const BASE_WITH_SLASH = `${CompleteEventPaths.LIVE_PREFIX}/:id`;

export const CompleteCurrentEventLivePaths: Record<Key, string> = Object.fromEntries(
  Object.entries(CurrentEventLivePaths).map(([k, v]) => {
    if (k === "ROOT" || v === "") {
      return [k, BASE_WITH_SLASH];
    }
    return [k, `${BASE_WITH_SLASH}/${v}`];
  })
) as Record<Key, string>;

// Path completo de uma sub-rota do evento ao vivo com :id já preenchido — pra
// <Link to>/<ButtonLink to>, que precisam da string (navigateToEventLiveSub só
// serve pra navegação imperativa).
export const buildCurrentEventLivePath = (subKey: keyof typeof CompleteCurrentEventLivePaths, id: string) =>
  CompleteCurrentEventLivePaths[subKey].replace(/:id/g, encodeURIComponent(id));

// `state` de navegação para quem leva ao live sem saber o status atual (ex.: aviso "o evento está acabando"):
// se o evento já não estiver em andamento, o layout do live manda para a página de visualização.
export const LIVE_OR_VIEW_STATE = { liveOrView: true } as const;
