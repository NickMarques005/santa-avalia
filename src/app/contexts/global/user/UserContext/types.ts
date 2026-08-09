import { GetUserMeta } from "@/shared/types/api/payloads/user.payloads";
import { Response } from "@/shared/types/api/response.types";
import { UserData } from "@/features/user/types/user.types";

export interface UserContextType {
  user: UserData | null;
  userMeta: GetUserMeta | null;
  userLoading: boolean;
  userInitialized: boolean;
  refreshUser: () => Promise<Response<UserData> | undefined>;
  verifySessionUser: () => Promise<Response<UserData> | undefined>;
  clearUser: () => void;
  updateUserFields: (fields: Partial<UserData>) => void;
  updateUserMeta: (meta: Partial<GetUserMeta>) => void;
}
