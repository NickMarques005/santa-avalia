import React from "react";
import clsx from "clsx";
import { useSearchParams } from "react-router-dom";
import { LuActivity, LuListChecks, LuServer } from "react-icons/lu";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import AdminManageHeader from "@/features/admin/components/AdminManageHeader";
import { useGetSystemHealth } from "@/features/admin/services/operations/adminSystem.api";
import SystemHealthTab from "./components/SystemHealthTab";
import SystemLogsTab from "./components/SystemLogsTab";
import { sumQueues } from "./helpers/systemQueues";
import tabStyles from "../_shared/AdminOpsPage.module.scss";
import styles from "./AdminSystemPage.module.scss";

type SystemTab = "health" | "logs";

// Valor de `?aba=` de cada aba; os atalhos do painel e o redirect da rota antiga de Logs usam `aba=logs`.
const TAB_PARAM: Record<SystemTab, string> = { health: "saude", logs: "logs" };

const TABS: { key: SystemTab; label: string }[] = [
  { key: "health", label: "Saúde" },
  { key: "logs", label: "Logs" },
];

const AdminSystemPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab: SystemTab = searchParams.get("aba") === TAB_PARAM.logs ? "logs" : "health";
  const changeTab = (next: SystemTab) => setSearchParams(next === "health" ? {} : { aba: TAB_PARAM[next] }, { replace: true });

  const { data: response, isLoading, isError, isFetching, refetch } = useGetSystemHealth();
  const health = response?.data;
  const errors24h = health?.errors24h ?? 0;
  const failedJobs = sumQueues(health?.queues ?? []).failed;

  return (
    <ScreenFrame withBody={false}>
      <div className={styles.page}>
        <AdminManageHeader
          title="Sistema"
          subtitle="Saúde dos serviços, filas de tarefas, uso de recursos do servidor e logs dos últimos 7 dias"
          icon={LuServer}
          stats={[
            { key: "errors", icon: LuActivity, value: errors24h, label: "Erros (24 h)", tone: errors24h > 0 ? "danger" : "default" },
            { key: "failed", icon: LuListChecks, value: failedJobs, label: "Tarefas com falha", tone: failedJobs > 0 ? "warning" : "default" },
          ]}
        />

        <div className={styles.content}>
          <div className={tabStyles.tabs} role="tablist">
            {TABS.map(({ key, label }) => (
              <button key={key} type="button" role="tab" aria-selected={tab === key} className={clsx(tabStyles.tab, tab === key && tabStyles.tabActive)} onClick={() => changeTab(key)}>
                {label}
                {key === "logs" && errors24h > 0 && <span className={tabStyles.tabBadge}>{errors24h}</span>}
              </button>
            ))}
          </div>

          {tab === "health" ? (
            <SystemHealthTab health={health} isLoading={isLoading} isError={isError} isFetching={isFetching} onRefresh={() => void refetch()} onOpenLogs={() => changeTab("logs")} />
          ) : (
            <SystemLogsTab />
          )}
        </div>
      </div>
    </ScreenFrame>
  );
};

export default AdminSystemPage;
