import { UserSession } from "@/shared/types/user/session.types";

export interface UserSessionItemProps {
  session: UserSession;
  onDetails?: (sessionId: string) => void;
}