import React from "react";
import { UserRoleProvider } from "./auth/UserRoleProvider";
import { UserProvider } from "./user/UserProvider";
import { AuthProvider } from "./auth/AuthProvider";
import { NavigationProgressProvider } from "./navigation/NavigationProgressProbider";

const MainProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <NavigationProgressProvider>
            <UserRoleProvider>
                <UserProvider>
                    <AuthProvider>
                        {children}
                    </AuthProvider>
                </UserProvider>
            </UserRoleProvider>
        </NavigationProgressProvider>
    );
};

export default MainProvider;