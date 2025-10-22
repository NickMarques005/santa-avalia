import { ProviderId } from "@/shared/types/auth/authProvider.types";

export interface AccessProviderGridProps {
  linkedProviders: ProviderId[];
  onLink: (providerId: ProviderId) => void;
  onUnlink: (providerId: ProviderId) => void;
  isProcessing: boolean;
  isProviderLoading: (key: ProviderId) => boolean;
}