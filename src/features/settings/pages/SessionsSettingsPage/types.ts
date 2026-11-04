import { UserSessionDeviceType } from "@/features/user/types/session.types";

// Sessão já normalizada para exibição: os componentes só consomem isto, nunca o DTO cru.
export interface SessionViewModel {
  sessionId: string;
  isCurrent: boolean;
  deviceType: UserSessionDeviceType;
  deviceTypeLabel: string;
  title: string;
  browserLabel: string;
  osLabel: string;
  city?: string;
  region?: string;
  country?: string;
  locationLabel: string;
  ipLabel: string;
  isActiveNow: boolean;
  statusLabel: string;
  signedInAbsolute: string;
  lastAccessAbsolute: string;
  lastAccessRelative: string;
  // Ausentes quando o backend não informa o fim da sessão.
  expiresAbsolute?: string;
  expiresRelative?: string;
}
