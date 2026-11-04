export type UserSessionDeviceType = "desktop" | "mobile" | "tablet" | "unknown";

export interface UserSession {
  id: string;
  sessionId: string;
  signedIn: string;
  lastAccess: string;
  expiresAt?: string;
  isCurrent: boolean;
  deviceType: UserSessionDeviceType;
  browser?: string;
  browserVersion?: string;
  os?: string;
  osVersion?: string;
  deviceLocation?: string;
  ipAddress: string;
}
