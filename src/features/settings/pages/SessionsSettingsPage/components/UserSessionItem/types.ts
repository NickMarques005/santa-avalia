import { UserSession } from "@/features/user/types/session.types";

export interface UserSessionItemProps {
  session: UserSession;
  onDetails?: (sessionId: string) => void;
  isMobile?: boolean;
}