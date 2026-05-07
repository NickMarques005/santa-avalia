import { ChatMessageBadge } from "@/features/chat/components/ChatMessageBadge/ChatMessageBadge";
import NewNotificationBadge from "@/features/notifications/components/NewNotificationBadge";
import { DesktopSidebarBadgeProps } from "./types";
import { BadgeSize } from "@/shared/components/primitives/badge/BaseBadge/types";

const DesktopSidebarBadge = ({ item }: DesktopSidebarBadgeProps) => {
  if (!item.key) return null;

  const badgeSize: BadgeSize = "sm";

  switch (item.key) {
    case "notifications":
      return <NewNotificationBadge size={badgeSize} />;
    case "chat":
      return <ChatMessageBadge size={badgeSize} />;
    default:
      return null;
  }
};

export default DesktopSidebarBadge;
