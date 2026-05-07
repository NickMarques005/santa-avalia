import CounterBadge from "@/shared/components/primitives/badge/CounterBadge";
import { ChatMessageBadgeProps } from "./types";

export function ChatMessageBadge({
  size
}: ChatMessageBadgeProps) {
  const unreadCount: number = 3;

  if (!unreadCount || unreadCount === 0) return null;

  return <CounterBadge count={unreadCount} size={size} />;
}