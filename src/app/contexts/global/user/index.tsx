import { ReactNode } from "react";
import { UserProvider } from "./UserContext";
import { LoginMethodsProvider } from "./LoginMethodsContext";
import { UserSessionProvider } from "./UserSessionContext";

export const UserProviderGroup = ({ children }: { children: ReactNode }) => (
  <UserProvider>
    <UserSessionProvider>
      <LoginMethodsProvider>
        {children}
      </LoginMethodsProvider>
    </UserSessionProvider>
  </UserProvider>
);