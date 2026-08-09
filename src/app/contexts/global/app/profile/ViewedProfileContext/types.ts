import { ViewedProfile } from "@/features/user/types/profile.types";

export interface ViewedProfileContextType {
  viewedProfile: ViewedProfile | null;
  isLoading: boolean;
  error: string | null;
  fetchViewedProfile: (usernameOrId: string) => Promise<void>;
  clearViewedProfile: () => void;
}
