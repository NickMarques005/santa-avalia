import { ReactNode, useState } from "react";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { UserRoleContext } from "./UserRoleContext";

export const UserRoleProvider = ({ children }: { children: ReactNode }) => {
  const [userRole, setUserRole] = useState<UserRole | null>(() => {
    const storedRole = localStorage.getItem("userRole");
    return storedRole ? (storedRole as UserRole) : null;
  });

  const handleUserRole = (role: UserRole) => {
    setUserRole(role);
    if (role) localStorage.setItem("userRole", role);
  };

  const clearRole = () => {
    setUserRole(null);
    localStorage.removeItem("userRole");
  };

  return (
    <UserRoleContext.Provider value={{ userRole, handleUserRole, clearRole }}>
      {children}
    </UserRoleContext.Provider>
  );
};
