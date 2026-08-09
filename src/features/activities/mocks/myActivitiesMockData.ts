import { Activity, AppActivityKind, UserActivityKind, EventActivityKind, EventActivityScope } from "@/features/activities/types/activity.types";

const actors = [
  { id: "u1", name: "Marina Alves", avatarUrl: "" },
  { id: "u2", name: "Rafael Souza", avatarUrl: "" },
  { id: "u3", name: "Beatriz Lima", avatarUrl: "" },
];

const appKinds: AppActivityKind[] = [
  "system-maintenance", "system-update", "system-announcement", "system-alert",
];
const userKinds: UserActivityKind[] = [
  "user-profile-updated", "user-password-changed", "user-notification-received",
  "user-task-assigned", "user-message-received",
];
const eventScopes: EventActivityScope[] = [
  "project", "evaluation", "form", "form-builder", "resource", "report",
];
const eventKindsByScope: Record<string, EventActivityKind[]> = {
  project: ["project-created", "project-updated"],
  evaluation: ["evaluation-created", "evaluation-published"],
  form: ["form-created", "form-submitted"],
  "form-builder": ["form-builder-created", "form-builder-updated"],
  resource: ["resource-uploaded"],
  report: ["report-generated"],
};

function randomDateWithinDays(days: number): string {
  const now = Date.now();
  const past = now - Math.random() * days * 24 * 60 * 60 * 1000;
  return new Date(past).toISOString();
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateMockMyActivities(count = 80): Activity[] {
  const result: Activity[] = [];

  for (let i = 0; i < count; i++) {
    const roll = Math.random();

    if (roll < 0.25) {
      const kind = pick(appKinds);
      result.push({
        id: `app-${i}`,
        activityType: "app",
        kind,
        message: `Atualização do sistema: ${kind.replace("system-", "")}`,
        severity: "info",
        createdAt: randomDateWithinDays(30),
        entity: { type: "system", label: "Sistema" },
        isRead: Math.random() > 0.4,
      });
    } else if (roll < 0.45) {
      const kind = pick(userKinds);
      result.push({
        id: `user-${i}`,
        activityType: "user",
        kind,
        message: `Sua conta: ${kind.replace("user-", "").replace("-", " ")}`,
        severity: kind === "user-password-changed" ? "warning" : "info",
        createdAt: randomDateWithinDays(30),
        entity: { type: "user", label: "Conta" },
        userId: "current-user",
        isRead: Math.random() > 0.5,
      });
    } else {
      const scope = pick(eventScopes);
      const kind = pick(eventKindsByScope[scope]);
      const actor = pick(actors);
      result.push({
        id: `event-${i}`,
        activityType: "event",
        kind,
        message: `${actor.name} atualizou ${scope}`,
        severity: "info",
        createdAt: randomDateWithinDays(30),
        entity: { type: scope, label: scope },
        actor,
        scope,
        eventId: `evt-${(i % 5) + 1}`,
        resources: {},
      });
    }
  }

  return result.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}