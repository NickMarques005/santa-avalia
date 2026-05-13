// useAppUserBehavior.ts
import { useCallback, useMemo, useState } from "react";
import { mockAdminManageUsers } from "@/shared/mocks/adminManageUsersMockData";
import { AppUser } from "@/shared/types/user/user.types";
import {
  FaCircleCheck,
  FaCircleXmark,
  FaClock,
  FaGlobe,
} from "react-icons/fa6";

export const useAppUserBehavior = () => {
  const [appUsers, setAppUsers] = useState<AppUser[]>(mockAdminManageUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(false); // expõe caso queira alterar loading

  const categories = useMemo(
    () => [
      {
        label: "Todos",
        value: "all",
        icon: FaGlobe,
      },
      {
        label: "Ativos",
        value: "active",
        icon: FaCircleCheck,
      },
      {
        label: "Inativos",
        value: "inactive",
        icon: FaCircleXmark,
      },
      {
        label: "Pendentes",
        value: "awaiting_approval",
        icon: FaClock,
      },
    ],
    [],
  );

  // Filtra e busca sobre o estado appUsers
  const filteredUsers = useMemo(() => {
    let list = [...appUsers];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (user) =>
          (user.name ?? "").toLowerCase().includes(q) ||
          (user.username ?? "").toLowerCase().includes(q) ||
          (user.email ?? "").toLowerCase().includes(q),
      );
    }
    if (selectedCategory !== "all") {
      list = list.filter((user) => user.status === selectedCategory);
    }
    return list;
  }, [appUsers, searchQuery, selectedCategory]);

  // Estatísticas derivadas do estado atual
  const stats = useMemo(() => {
    const total = appUsers.length;
    const active = appUsers.filter((u) => u.status === "active").length;
    const awaitingApproval = appUsers.filter((u) => u.status === "awaiting_approval").length;
    return {
      total,
      active,
      awaitingApproval,
    };
  }, [appUsers]);
  const handleUserClick = useCallback((user: AppUser) => {
    console.log("Usuário selecionado:", user);
  }, []);

  return {
    appUsers,
    setAppUsers,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    isLoading,
    setIsLoading,
    categories,
    filteredUsers,
    stats,
    handleUserClick,
  } as const;
};

export default useAppUserBehavior;
