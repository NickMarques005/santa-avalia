import type { Activity } from "@/features/activities/types/activity.types";

export type ActivityAvatarKind =
  | { kind: "actor"; name: string; avatarUrl?: string }
  | { kind: "system" } // AppActivity — sem actor, é o sistema/automação
  | { kind: "account" }; // UserActivity sem actor — é sobre a própria conta do usuário

const ACCOUNT_KINDS: string[] = ["user-profile-updated", "user-password-changed"];

export function resolveActivityAvatar(activity: Activity): ActivityAvatarKind {
  if (activity.actor) {
    return { kind: "actor", name: activity.actor.name, avatarUrl: activity.actor.avatarUrl };
  }

  // "Sua conta" só para fatos da própria conta; notificações sem ator vêm do sistema.
  if (activity.activityType === "user" && ACCOUNT_KINDS.includes(activity.kind)) {
    return { kind: "account" };
  }

  return { kind: "system" };
}