import { SessionViewModel } from "../../types";

export interface UserSessionListProps {
  currentSession?: SessionViewModel;
  otherSessions: SessionViewModel[];
  onDetails: (sessionId: string) => void;
  onRevoke: (session: SessionViewModel) => void;
  disabled?: boolean;
}
