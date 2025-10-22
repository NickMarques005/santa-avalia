const ROOT = ":slug"; // parâmetro dinâmico

export const CurrentEventSubPaths = {
  GENERAL: "geral",
  RESOURCES: "recursos",
  MEMBERS: "membros",
  CHAT: "chat",
  ACTIVITIES: "atividades",
  SETTINGS: "configuracoes",
} as const;

export const CurrentEventPaths = {
  ROOT,
  ...CurrentEventSubPaths,
} as const;

type CurrentEventPathsKey = keyof typeof CurrentEventPaths;

export const CompleteCurrentEventPaths: Record<CurrentEventPathsKey, string> =
  Object.fromEntries(
    Object.entries(CurrentEventPaths).map(([key, value]) => {
      if (key === "ROOT") return [key, `${ROOT}`];
      return [key, `${ROOT}/${value}`];
    })
  ) as Record<CurrentEventPathsKey, string>;