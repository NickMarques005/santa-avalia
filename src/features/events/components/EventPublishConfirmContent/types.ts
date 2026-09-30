import type {
  EventPublishSchedule,
  EventReadinessIssue,
} from "@/features/events/types/event.readiness.types";

export interface EventPublishConfirmContentProps {
  // null quando o backend ainda não calculou a agenda (período incompleto) — o diálogo cai num texto genérico.
  schedule: EventPublishSchedule | null;
  timezone: string | null;
  warnings: EventReadinessIssue[];
}
