export type UserRouteVerificationVariant = "default" | "admin";
export type UserRouteVerificationStatus = "idle" | "verifying" | "done";

export interface UserRouteVerificationContextType {
  variant: UserRouteVerificationVariant;
  status: UserRouteVerificationStatus;
  message: string;
  startVerification: (
    variant: UserRouteVerificationVariant,
    message?: string,
  ) => void;
  transitionTo: (
    variant: UserRouteVerificationVariant,
    message: string,
  ) => void;
  finishVerification: () => void;
}
