import { ReactNode } from "react";
import { UserProvider } from "./UserContext";
import { LoginMethodsProvider } from "./LoginMethodsContext";
import { UserSessionProvider } from "./UserSessionContext";
import { UserRouteVerificationProvider } from "./UserRouteVerificationContext";

export const UserProviderGroup = ({ children }: { children: ReactNode }) => (
  <UserProvider>
    <UserSessionProvider>
      <LoginMethodsProvider>
        <UserRouteVerificationProvider>
          {children}
        </UserRouteVerificationProvider>
      </LoginMethodsProvider>
    </UserSessionProvider>
  </UserProvider>
);
