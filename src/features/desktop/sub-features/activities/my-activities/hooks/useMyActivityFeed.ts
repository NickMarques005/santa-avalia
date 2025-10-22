import { useCallback } from "react";
import type { FetchMuiTableParams, FetchMuiTableResult } from "@/shared/mui/components/table/MuiBaseTable/types";
import { mockActivityFeed } from "@/shared/mocks/activityFeedMockData";
import { FeedActivity } from "@/shared/types/features/activity/activity.types";

export const useMyActivityFeed = () => {
  const fetchActivityFeed = useCallback(
    async (params: FetchMuiTableParams<FeedActivity>): Promise<FetchMuiTableResult<FeedActivity>> => {
      const { page, pageSize, sortModel, query } = params;

      // simula delay
      await new Promise((r) => setTimeout(r, 220));

      // clona mock
      const raw = Array.isArray(mockActivityFeed) ? mockActivityFeed.slice() : [];

      // filtro por query (procura na mensagem)
      let filtered = raw;
      if (query && query.trim()) {
        const lq = query.toLowerCase();
        filtered = raw.filter((it) => (it.message ?? "").toLowerCase().includes(lq));
      }

      // ordenação genérica: sortModel[0] se existir
      if (sortModel && sortModel.length) {
        const s = sortModel[0];
        const field = s.field as keyof FeedActivity;
        filtered.sort((a, b) => {
          const av = a[field];
          const bv = b[field];

          if (av == null) return 1;
          if (bv == null) return -1;
          if (av === bv) return 0;

          const asStr = String(av);
          const bsStr = String(bv);

          return s.sort === "asc" ? (asStr > bsStr ? 1 : -1) : asStr > bsStr ? -1 : 1;
        });
      } else {
        // padrão: mais recente primeiro
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }

      const total = filtered.length;
      const start = page * pageSize;
      const rows = filtered.slice(start, start + pageSize);

      return { rows, total };
    },
    []
  );

  const markAllAsRead = () => {
    console.log("Marcar todas as atividades como lidas");
  }

  return { fetchActivityFeed, markAllAsRead };
};

export default useMyActivityFeed;