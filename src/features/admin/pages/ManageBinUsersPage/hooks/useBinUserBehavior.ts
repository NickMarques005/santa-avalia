import { useCallback, useMemo, useState } from "react";
import { mockAdminManageBinUsers } from "@/shared/mocks/adminManageBinUsersMockData";
import { AppUser } from "@/shared/types/user/user.types";

const useBinUserBehavior = () => {
  const [binUsers, setBinUsers] = useState<AppUser[]>(mockAdminManageBinUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return binUsers;

    const query = searchQuery.toLowerCase();
    return binUsers.filter(
      (user) =>
        user.name?.toLowerCase().includes(query) ||
        user.username?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query),
    );
  }, [binUsers, searchQuery]);

  const deletedCount = binUsers.length;

  const handleUserClick = useCallback((user: AppUser) => {
    console.log("Usuário clicado:", user);
  }, []);

  return {
    binUsers,
    setBinUsers,
    filteredUsers,
    deletedCount,
    searchQuery,
    setSearchQuery,
    isLoading,
    setIsLoading,
    handleUserClick,
  } as const;
};

export default useBinUserBehavior;