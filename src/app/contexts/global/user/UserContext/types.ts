import { Response } from "@/shared/types/api/response.types";
import { UserData } from "@/shared/types/user/user.types";

export interface UserContextType {
  user: UserData | null;
  userLoading: boolean;
  refreshUser: () => Promise<Response<UserData> | undefined>;
  verifySessionUser: () => Promise<Response<UserData> | undefined>;
  clearUser: () => void;
  updateUserFields: (fields: Partial<UserData>) => void;
  userInitialized: boolean;
}