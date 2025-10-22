import { LoadingStructure } from "@/shared/types/components/loading.types";

export interface AuthContextType {
  logoutUser: (onSuccess?: () => void) => Promise<void>;
  authLoading: LoadingStructure;
}