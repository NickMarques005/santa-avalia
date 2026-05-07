import { UserSession } from "@/shared/types/user/session.types";

export interface UserSessionListProps {
  sessions: UserSession[];
  onSessionDetails?: (sessionId: string) => void;
}
