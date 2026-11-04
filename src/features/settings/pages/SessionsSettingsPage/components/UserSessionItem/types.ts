import { SessionViewModel } from "../../types";

export interface UserSessionItemProps {
  session: SessionViewModel;
  onDetails: (sessionId: string) => void;
  onRevoke: (session: SessionViewModel) => void;
  disabled?: boolean;
}
