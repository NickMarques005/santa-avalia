export interface AuthSessionContextType {
  isSessionExpired: boolean;
  setSessionExpired: (expired: boolean) => void;
}
