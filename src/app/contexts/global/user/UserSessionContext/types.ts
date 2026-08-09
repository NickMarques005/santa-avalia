
import { UserSessionData } from "@/features/user/types/session.types";
import { LoadingStructure } from "@/shared/types/components/loading.types";

export interface UserSessionContextValue {
  userSessions: UserSessionData[] | null;
  fetchUserSessions: () => Promise<void>;
  loadingSessions: LoadingStructure;
}