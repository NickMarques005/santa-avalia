import { ViewedProfile } from "@/shared/types/user/profile.types";

export interface ViewedProfileContextType {
  viewedProfile: ViewedProfile | null;
  isLoading: boolean;
  error: string | null;
  fetchViewedProfile: (usernameOrId: string) => Promise<void>;
  clearViewedProfile: () => void;
}
