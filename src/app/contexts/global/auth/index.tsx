import { ReactNode } from "react";
import { AuthProvider } from "./AuthContext";
import { AuthSessionProvider } from "./AuthSessionContext";

export const AuthProviderGroup = ({ children }: { children: ReactNode }) => (
  <AuthProvider>
    <AuthSessionProvider>
      {children}
    </AuthSessionProvider>
  </AuthProvider>
);