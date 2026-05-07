import { useState, useEffect, useCallback, useRef } from "react";
import { InvitationFilterType } from "@/shared/constants/options/dropdown/invitation/userInvitationFilterDropdown.options";
import { InvitationSortType } from "@/shared/constants/options/dropdown/invitation/userInvitationSortDropdown.options";
import { mockUserInvitations } from "@/shared/mocks/userInvitationMockData";
import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";
import { usePagination } from "@/shared/hooks/pagination/usePagination";

const PAGE_SIZE = 6;

interface FetchParams {
  page: number;
  pageSize: number;
  search: string;
  filter: InvitationFilterType;
  sort: InvitationSortType;
}

interface FetchResult {
  items: UserInvitationData[];
  total: number;
  stats: {
    pending: number;
    urgent: number;
  };
}

// Simula a lógica que o backend executaria — filtro, busca, sort e slice por página.
// Substituir pelo serviço real mantendo a mesma assinatura de retorno.
async function mockFetchInvitations({
  page,
  pageSize,
  search,
  filter,
  sort,
}: FetchParams): Promise<FetchResult> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const priorityOrder: Record<string, number> = {
    urgent: 4,
    high: 3,
    medium: 2,
    low: 1,
  };

  let filtered = [...mockUserInvitations];

  if (filter !== "all") {
    const filterMap: Record<string, (inv: UserInvitationData) => boolean> = {
      pending: (inv) => inv.status === "pending",
      urgent: (inv) => inv.priority === "urgent",
      role_change: (inv) => inv.type === "role_change_request",
      validation: (inv) => inv.type === "account_validation",
      team_join: (inv) => inv.type === "team_join_request",
      permissions: (inv) => inv.type === "permission_request",
    };
    if (filterMap[filter]) filtered = filtered.filter(filterMap[filter]);
  }

  if (search.trim()) {
    const query = search.toLowerCase();
    filtered = filtered.filter(
      (inv) =>
        inv.title.toLowerCase().includes(query) ||
        inv.message.toLowerCase().includes(query) ||
        inv.requester.name.toLowerCase().includes(query) ||
        inv.requester.email.toLowerCase().includes(query),
    );
  }

  const sortFns: Record<string, (a: UserInvitationData, b: UserInvitationData) => number> = {
    dateDesc: (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    dateAsc: (a, b) => a.createdAt.getTime() - b.createdAt.getTime(),
    priorityDesc: (a, b) => priorityOrder[b.priority] - priorityOrder[a.priority],
    priorityAsc: (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority],
    nameAsc: (a, b) => a.requester.name.localeCompare(b.requester.name),
    nameDesc: (a, b) => b.requester.name.localeCompare(a.requester.name),
  };

  if (sortFns[sort]) filtered.sort(sortFns[sort]);

  const stats = {
    pending: filtered.filter((inv) => inv.status === "pending").length,
    urgent: filtered.filter((inv) => inv.priority === "urgent").length,
  };

  const start = (page - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);

  return { items, total: filtered.length, stats };
}

export const useInvitationBehavior = () => {
  const [invitations, setInvitations] = useState<UserInvitationData[]>([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, urgent: 0 });
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<InvitationSortType>("dateDesc");
  const [filterBy, setFilterBy] = useState<InvitationFilterType>("all");
  const [isLoading, setIsLoading] = useState(true);

  const pagination = usePagination({ pageSize: PAGE_SIZE });

  // Ref para evitar race conditions entre fetches concorrentes
  const fetchIdRef = useRef(0);

  const fetchInvitations = useCallback(
    async (page: number) => {
      const fetchId = ++fetchIdRef.current;
      setIsLoading(true);

      try {
        const result = await mockFetchInvitations({
          page,
          pageSize: PAGE_SIZE,
          search: searchQuery,
          filter: filterBy,
          sort: sortBy,
        });

        if (fetchId !== fetchIdRef.current) return;

        setInvitations(result.items);
        pagination.setTotalItems(result.total);
        setStats({
          total: result.total,
          pending: result.stats.pending,
          urgent: result.stats.urgent,
        });
      } finally {
        if (fetchId === fetchIdRef.current) setIsLoading(false);
      }
    },
    [searchQuery, filterBy, sortBy],
  );

  // Busca ao mudar página
  useEffect(() => {
    fetchInvitations(pagination.currentPage);
  }, [pagination.currentPage, fetchInvitations]);

  // Ao mudar filtro, busca ou sort: volta para página 1 e dispara novo fetch
  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      pagination.resetPage();
    },
    [pagination.resetPage],
  );

  const handleFilterChange = useCallback(
    (value: InvitationFilterType) => {
      setFilterBy(value);
      pagination.resetPage();
    },
    [pagination.resetPage],
  );

  const handleSortChange = useCallback(
    (value: InvitationSortType) => {
      setSortBy(value);
      pagination.resetPage();
    },
    [pagination.resetPage],
  );

  return {
    invitations,
    stats,
    searchQuery,
    setSearchQuery: handleSearchChange,
    sortBy,
    setSortBy: handleSortChange,
    filterBy,
    setFilterBy: handleFilterChange,
    isLoading,
    pagination,
  };
};