import { ReactNode } from "react";
import { UserProvider } from "./UserContext";
import { LoginMethodsProvider } from "./LoginMethodsContext";
import { UserRouteVerificationProvider } from "./UserRouteVerificationContext";

export const UserProviderGroup = ({ children }: { children: ReactNode }) => (
  <UserProvider>
    <LoginMethodsProvider>
      <UserRouteVerificationProvider>
        {children}
      </UserRouteVerificationProvider>
    </LoginMethodsProvider>
  </UserProvider>
);
