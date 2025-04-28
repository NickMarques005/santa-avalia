import React from "react";
import { UserRoleProvider } from "./auth/UserRoleProvider";
import { UserProvider } from "./user/UserProvider";

const MainProvider = ({ children }: { children: React.ReactNode }) => {
    return (

        <UserRoleProvider>
            <UserProvider>
                {children}
            </UserProvider>
        </UserRoleProvider>
    );
};

export default MainProvider;