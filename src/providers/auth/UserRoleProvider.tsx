import { createContext, useContext, useState } from "react";
import { UserRole } from "../../types/auth/UserRoleTypes";

interface UserRoleContextProps {
    userRole: UserRole;
    handleUserRole: (role: UserRole) => void;
    clearRole: () => void;
}

const UserRoleContext = createContext<UserRoleContextProps | undefined>(undefined);

export const UserRoleProvider = ({ children }: { children: React.ReactNode }) => {
    const [userRole, setUserRole] = useState<UserRole>(() => {
        const storedRole = localStorage.getItem("userRole");
        return storedRole ? (storedRole as UserRole) : null;
    }
    );

    const handleUserRole = (role: UserRole) => {
        setUserRole(role);
        
        if(role)
        {
            localStorage.setItem("userRole", role); 
        }
    }

    const clearRole = () => {
        setUserRole(null);
    }

    return (
        <UserRoleContext.Provider value={{ 
            userRole, handleUserRole,
            clearRole
        }}>
            {children}
        </UserRoleContext.Provider>
    );
};

export const useUserRole = () => {
    const context = useContext(UserRoleContext);
    if (!context) throw new Error("useUserRole precisa ser usado dentro de UserRoleProvider");
    return context;
};