import { UserSession } from "@/features/user/types/session.types";

export interface UserSessionListProps {
  sessions: UserSession[];
  onSessionDetails?: (sessionId: string) => void;
  isMobile?: boolean;
}
