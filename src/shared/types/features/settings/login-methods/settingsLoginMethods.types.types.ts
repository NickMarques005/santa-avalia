import { ProviderId } from "@/shared/types/auth/authProvider.types";

export interface ResponseGetLoginProvidersValues {
  email: string;
  providers: ProviderId[];
}