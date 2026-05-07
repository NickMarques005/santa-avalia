export interface AuthSessionContextType {
  isSessionExpired: boolean;
  setSessionExpired: (expired: boolean) => void;
  handleCheckSession: () => Promise<boolean>;
  activateSessionExpiration: () => void;
}
