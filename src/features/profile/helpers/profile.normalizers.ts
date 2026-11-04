import {
  EMPTY_PROFILE_ABOUT,
  type ProfileAbout,
  type ProfileDisciplineItem,
  type ProfileEventEvaluation,
  type ProfileEventItem,
  type ProfileMilestoneItem,
  type ProfileStats,
} from "../types/profile.types";

// Normalizadores da API de perfil: a resposta é tratada como NÃO confiável (backend defasado, deploy parcial,
// campo novo ausente). Cada campo cai num default seguro, para a tela nunca quebrar por `undefined`.

const toCount = (value: unknown): number => (typeof value === "number" && Number.isFinite(value) ? value : 0);
const toNullableNumber = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) ? value : null;
const toNullableString = (value: unknown): string | null => (typeof value === "string" ? value : null);
const asRecord = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" ? (value as Record<string, unknown>) : {};

export const normalizeProfileStats = (raw: unknown): ProfileStats => {
  const stats = asRecord(raw);
  const events = asRecord(stats.events);
  const evaluations = asRecord(stats.evaluations);
  const reports = asRecord(stats.reports);

  return {
    events: {
      total: toCount(events.total),
      ongoing: toCount(events.ongoing),
      finished: toCount(events.finished),
      organized: toCount(events.organized),
    },
    evaluations: {
      assigned: toCount(evaluations.assigned),
      completed: toCount(evaluations.completed),
      projects: toCount(evaluations.projects),
      events: toCount(evaluations.events),
      averageScore: toNullableNumber(evaluations.averageScore),
    },
    reports: "saved" in reports ? { saved: toCount(reports.saved) } : null,
    isOwner: stats.isOwner === true,
  };
};

const normalizeEventEvaluation = (raw: unknown): ProfileEventEvaluation | null => {
  if (!raw || typeof raw !== "object") return null;
  const evaluation = raw as Record<string, unknown>;
  return {
    assigned: toCount(evaluation.assigned),
    completed: toCount(evaluation.completed),
    averageScore: toNullableNumber(evaluation.averageScore),
  };
};

export const normalizeProfileEvent = (raw: ProfileEventItem): ProfileEventItem => ({
  ...raw,
  imageUrl: toNullableString(raw.imageUrl),
  startDate: toNullableString(raw.startDate),
  endDate: toNullableString(raw.endDate),
  locationName: toNullableString(raw.locationName),
  joinedAt: toNullableString(raw.joinedAt),
  memberCount: toCount(raw.memberCount),
  projectCount: toCount(raw.projectCount),
  roleInEvent: raw.roleInEvent === "organizer" ? "organizer" : "member",
  evaluation: normalizeEventEvaluation(raw.evaluation),
});

/** Campo ausente (backend defasado) ou de tipo errado vira string vazia. */
export const normalizeProfileAbout = (raw: unknown): ProfileAbout => {
  const about = asRecord(raw);
  const text = (key: keyof ProfileAbout): string => (typeof about[key] === "string" ? (about[key] as string) : "");
  return {
    ...EMPTY_PROFILE_ABOUT,
    bio: text("bio"),
    institution: text("institution"),
    position: text("position"),
    lattesUrl: text("lattesUrl"),
    linkedinUrl: text("linkedinUrl"),
    websiteUrl: text("websiteUrl"),
  };
};

export const normalizeProfileDisciplines = (raw: unknown): ProfileDisciplineItem[] =>
  (Array.isArray(raw) ? raw : []).flatMap((item): ProfileDisciplineItem[] => {
    const { name, eventCount } = asRecord(item);
    return typeof name === "string" && name ? [{ name, eventCount: toCount(eventCount) }] : [];
  });

/** Marco sem evento/data válidos é descartado (sem eles não há texto nem destino). */
export const normalizeProfileMilestones = (raw: unknown): ProfileMilestoneItem[] =>
  (Array.isArray(raw) ? raw : []).flatMap((item): ProfileMilestoneItem[] => {
    const milestone = asRecord(item);
    const event = asRecord(milestone.event);
    const validType = milestone.type === "joined" || milestone.type === "evaluated";
    if (!validType || typeof milestone.id !== "string" || typeof milestone.at !== "string") return [];
    if (typeof event.id !== "string" || typeof event.slug !== "string" || typeof event.name !== "string") return [];
    return [
      {
        id: milestone.id,
        type: milestone.type as ProfileMilestoneItem["type"],
        at: milestone.at,
        event: { id: event.id, slug: event.slug, name: event.name },
        role: milestone.role === "organizer" ? "organizer" : "member",
        count: toCount(milestone.count),
      },
    ];
  });
