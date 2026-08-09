import type { Activity } from "@/features/activities/types/activity.types";

export type ActivityAvatarKind =
  | { kind: "actor"; name: string; avatarUrl?: string }
  | { kind: "system" } // AppActivity — sem actor, é o sistema/automação
  | { kind: "account" }; // UserActivity sem actor — é sobre a própria conta do usuário

export function resolveActivityAvatar(activity: Activity): ActivityAvatarKind {
  if (activity.actor) {
    return { kind: "actor", name: activity.actor.name, avatarUrl: activity.actor.avatarUrl };
  }

  if (activity.activityType === "user") {
    return { kind: "account" };
  }

  return { kind: "system" };
}