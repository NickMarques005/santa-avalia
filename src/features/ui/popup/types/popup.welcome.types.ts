export type WelcomePopupStatus = "pending" | "seen" | "dismissed" | "completed";

export interface WelcomePopupRecord {
  popupKey: string;
  version: number;
  status: WelcomePopupStatus;
  seenAt: string | null;
  dismissedAt: string | null;
  completedAt: string | null;
}
