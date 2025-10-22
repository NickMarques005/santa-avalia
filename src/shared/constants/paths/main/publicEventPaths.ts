const ROOT = "eventos";

export const PublicEventPaths = {
  ROOT,
  COMPLETED: "concluidos",
  VIEW: ":eventId",
} as const;

type PublicEventPathsKey = keyof typeof PublicEventPaths;

export const CompletePublicEventPaths: Record<PublicEventPathsKey, string> =
  Object.fromEntries(
    Object.entries(PublicEventPaths).map(([key, value]) => {
      if (key === "ROOT") return [key, `/${ROOT}`];
      return [key, `/${ROOT}/${value}`];
    })
  ) as Record<PublicEventPathsKey, string>;

export const completedEventsPath = () => CompletePublicEventPaths.COMPLETED;
export const eventViewPath = (eventId = "") => `/${ROOT}/${encodeURIComponent(String(eventId))}`;

export default {
  PublicEventPaths,
  CompletePublicEventPaths,
  completedEventsPath,
  eventViewPath,
};
