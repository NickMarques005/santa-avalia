import React, { useMemo } from "react";
import { MdArrowOutward } from "react-icons/md";
import clsx from "clsx";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import type { SystemMetricItem } from "@/shared/types/features/system/system-overview.types";
import { useGetSystemHealth } from "@/features/admin/services/operations/adminSystem.api";
import { useGetLogSummary } from "@/features/admin/services/operations/adminLogs.api";
import { useGetStorageOverview } from "@/features/admin/services/operations/adminStorage.api";
import { formatBytes, formatUptime } from "@/features/admin/helpers/formatOps";
import styles from "./SystemOverviewSection.module.scss";
import { SYSTEM_STATUS_CONFIG } from "@/features/admin/constants/systemStatus.config";
import MetricCard from "./components/MetricCard";
import LogsCard from "./components/LogsCard/LogsCard";
import StatusCard from "./components/StatusCard";

const MB = 1024 * 1024;

const minutesAgoLabel = (iso: string): string => {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000 / 60);
  if (diff < 1) return "agora mesmo";
  if (diff === 1) return "há 1 min";
  return `há ${diff} min`;
};

const weekdayLabel = (isoDate: string) =>
  new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("pt-BR", { weekday: "short", timeZone: "UTC" }).replace(".", "");

// Resumo do sistema no painel: saúde ao vivo (/admin/system/health), alertas dos últimos 7 dias e uso do armazenamento.
const SystemOverviewSection: React.FC = () => {
  const { data: healthResponse } = useGetSystemHealth();
  const { data: summaryResponse } = useGetLogSummary();
  const { data: storage } = useGetStorageOverview();

  const health = healthResponse?.data;
  const summary = summaryResponse?.data;

  const sparkData = useMemo(
    () => (summary?.series ?? []).map((day) => ({ day: weekdayLabel(day.date), value: day.error + day.warn })),
    [summary],
  );

  const metrics = useMemo<SystemMetricItem[]>(() => {
    if (!health) return [];
    const failedJobs = health.queues.reduce((total, queue) => total + queue.failed, 0);
    return [
      {
        key: "logs",
        label: "Alertas nas últimas 24 h",
        value: String(health.errors24h + health.warnings24h),
      },
      { key: "errorRate", label: "Tarefas com falha", value: String(failedJobs) },
      ...(storage
        ? [
            {
              key: "storage",
              label: "Armazenamento usado",
              value: formatBytes(storage.totalBytes),
              capacity: storage.limitBytes
                ? { used: Math.round(storage.totalBytes / MB), total: Math.round(storage.limitBytes / MB), unit: "MB" }
                : undefined,
            } satisfies SystemMetricItem,
          ]
        : []),
    ];
  }, [health, storage]);

  const status = health?.status ?? "healthy";
  const statusCfg = SYSTEM_STATUS_CONFIG[status];
  const logsMetric = metrics.find((m) => m.key === "logs");
  const otherMetrics = metrics.filter((m) => m.key !== "logs");

  return (
    <DashboardCardSection
      header={{
        title: "Sistema",
        subtitle: health ? health.statusLabel : "Verificando os serviços…",
        actionSlot: (
          <ButtonLink to={CompleteAdminPaths.SYSTEM} variant="outline" scheme="admin" size="sm">
            Conferir sistema <MdArrowOutward />
          </ButtonLink>
        ),
      }}
      className={clsx(styles.card, styles.cardBackground, styles[status])}
    >
      <div className={styles.glow} aria-hidden />

      <div className={styles.body}>
        <StatusCard
          cfg={statusCfg}
          uptimeLabel={health ? formatUptime(health.process.uptimeSeconds) : "—"}
          lastUpdatedLabel={health ? minutesAgoLabel(health.checkedAt) : "verificando"}
        />

        <div className={styles.metricsArea}>
          <div className={styles.metricsRow}>
            {otherMetrics.map((item) => (
              <MetricCard key={item.key} item={item} />
            ))}
          </div>

          {logsMetric && <LogsCard metric={logsMetric} status={status} sparkData={sparkData} />}
        </div>
      </div>
    </DashboardCardSection>
  );
};

export default SystemOverviewSection;
