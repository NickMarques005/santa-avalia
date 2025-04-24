import React from "react";
import { UserRoleProvider } from "./auth/UserRoleProvider";

const MainProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <UserRoleProvider>
            {children}
        </UserRoleProvider>
    );
};

export default MainProvider;