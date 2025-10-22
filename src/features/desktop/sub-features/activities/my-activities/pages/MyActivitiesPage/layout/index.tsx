import React, { useCallback, useEffect, useState } from "react";
import styles from "./MyActivitiesLayout.module.scss";
import { ActivityEntityType, FeedActivity } from "@/shared/types/features/activity/activity.types";
import useMyActivityFeed from "../../../hooks/useMyActivityFeed";
import { getActivityFeedColumns } from "../components/table/ActivityFeedTableColumns/component";
import ActivityFeedTable from "../components/table/ActivityFeedTable";
import ActivityFeedToolbar from "../components/toolbar/ActivityFeedToolbar";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import ActivityFeedHeaderStats from "../components/stats/ActivityFeedHeaderStats";

const MyActivitiesLayout: React.FC = () => {
  const { fetchActivityFeed, markAllAsRead } = useMyActivityFeed();
  const columns = getActivityFeedColumns();

  // Busca controlada (passada para o fetch)
  const [query, setQuery] = useState<string>("");
  const [entityFilter, setEntityFilter] = useState<ActivityEntityType | "all">("all");

  // stats
  const [total, setTotal] = useState<number>(0);
  const [unread, setUnread] = useState<number>(0);
  const [todayCount, setTodayCount] = useState<number>(0);
  const [lastActivityAt, setLastActivityAt] = useState<string | null>(null);

  // função de cálculo de resumo (demo: solicita uma página grande; no backend crie rota /summary)
  const computeStats = useCallback(async () => {
    try {
      const { rows, total: t } = await fetchActivityFeed({ page: 0, pageSize: 2000, sortModel: [], query });
      setTotal(t);

      // unread mock: assumimos que ActivityFeedItem não tem isRead na tipagem — se tiver, use-a
      const unreadCount = rows.filter((r) => r.isRead === false).length;
      setUnread(unreadCount);

      // today count
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      const today = rows.filter((r) => new Date(r.createdAt) >= startOfDay).length;
      setTodayCount(today);

      // last activity
      const last = rows.length ? rows[0].createdAt : null;
      setLastActivityAt(last ? formatRelativeTimeFromNow(last) : null);
    } catch (err) {
      console.error("Erro ao calcular estatísticas de atividades", err);
    }
  }, [fetchActivityFeed, query]);

  useEffect(() => {
    computeStats();
  }, [computeStats, entityFilter]);

  const handleRowClick = useCallback((row: FeedActivity) => {
    console.log("Clicou na atividade:", row.id, row);
  }, []);

  const handleExport = useCallback(() => {
    console.log("Exportar atividades - query:", query, "entity:", entityFilter);
  }, [query, entityFilter]);

  return (
    <div className={styles.view}>
      <div className={styles.header}>
        <ActivityFeedHeaderStats
          total={total}
          unread={unread}
          today={todayCount}
          lastActivityAt={lastActivityAt}
        />
      </div>

      <div className={styles.tableContent}>
        <ActivityFeedToolbar
          query={query}
          onQueryChange={setQuery}
          entityFilter={entityFilter}
          onEntityFilterChange={setEntityFilter}
          onExport={handleExport}
          onMarkAllRead={() => markAllAsRead && markAllAsRead()}
        />

        {/* Table wrapper: pedimos pra ocupar todo espaço do pai com height="100%" */}
        <ActivityFeedTable
          columns={columns}
          fetchRows={fetchActivityFeed}
          query={query}
          initialPageSize={10}
          pageSizeOptions={[10, 25, 50]}
          onRowClick={handleRowClick}
          height="100%"
        />
      </div>
    </div>
  );
};

export default MyActivitiesLayout;