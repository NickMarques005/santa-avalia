import React from "react";
import { UserRoleProvider } from "./auth/UserRoleProvider";
import { UserProvider } from "./user/UserProvider";
import { AuthProvider } from "./auth/AuthProvider";
import { NavigationProgressProvider } from "./navigation/NavigationProgressProbider";
import { SessionStorageProvider } from "./storage/SessionStorageProvider";

const MainProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <SessionStorageProvider>
            <NavigationProgressProvider>
                <UserRoleProvider>
                    <UserProvider>
                        <AuthProvider>
                            {children}
                        </AuthProvider>
                    </UserProvider>
                </UserRoleProvider>
            </NavigationProgressProvider>
        </SessionStorageProvider>
    );
};

export default MainProvider;