import { ProviderId } from "@/shared/types/auth/authProvider.types";

export interface LoginMethodsContextType {
  linkedProviders: ProviderId[];
  isProcessing: boolean;
  refreshProviders: () => Promise<void>;
}
