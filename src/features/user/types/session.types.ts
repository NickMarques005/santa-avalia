export interface UserSession {
  id: string;
  sessionId: string;
  signedIn: string;
  lastAccess: string;
  isCurrent: boolean;
  isRevoked: boolean;
  deviceType: "desktop" | "mobile";
  deviceName: string;
  deviceLocation?: string;
  ipAddress: string;
}