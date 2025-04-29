import React from "react";
import { UserRoleProvider } from "./auth/UserRoleProvider";
import { UserProvider } from "./user/UserProvider";
import { AuthProvider } from "./auth/AuthProvider";

const MainProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <UserRoleProvider>
            <UserProvider>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </UserProvider>
        </UserRoleProvider>
    );
};

export default MainProvider;