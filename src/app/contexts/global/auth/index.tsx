import { ReactNode } from "react";
import { AuthProvider } from "./AuthContext";
import { AuthSessionProvider } from "./AuthSessionContext";
import { SignOutProvider } from "./SignOutContext/SignOutProvider";

export const AuthProviderGroup = ({ children }: { children: ReactNode }) => (
  <AuthProvider>
    <AuthSessionProvider>
      <SignOutProvider>{children}</SignOutProvider>
    </AuthSessionProvider>
  </AuthProvider>
);
