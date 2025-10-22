import { ProviderId } from "@/shared/types/auth/authProvider.types";
import { ReactNode } from "react";

export interface AccessProvider {
  id: ProviderId;
  label: string;
  icon: ReactNode;
}