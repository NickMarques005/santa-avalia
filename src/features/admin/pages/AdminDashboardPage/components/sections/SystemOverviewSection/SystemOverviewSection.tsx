import React from "react";
import { MdArrowOutward } from "react-icons/md";
import clsx from "clsx";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import type { SystemOverviewData } from "@/shared/types/features/system/system-overview.types";
import { mockSystemOverviewData } from "@/shared/mocks/adminSystemOverviewMockData";
import styles from "./SystemOverviewSection.module.scss";
import { SYSTEM_STATUS_CONFIG } from "../../../constants/systemStatus.config";
import MetricCard from "./components/MetricCard";
import LogsCard from "./components/LogsCard/LogsCard";
import StatusCard from "./components/StatusCard";

const SystemOverviewSection: React.FC = () => {
  const data: SystemOverviewData = mockSystemOverviewData;
  const statusCfg = SYSTEM_STATUS_CONFIG[data.status];

  const lastUpdatedLabel = (() => {
    const diff = Math.floor(
      (Date.now() - new Date(data.lastUpdated).getTime()) / 1000 / 60,
    );
    if (diff < 1) return "agora mesmo";
    if (diff === 1) return "há 1 min";
    return `há ${diff} min`;
  })();

  const logsMetric = data.metrics.find((m) => m.key === "logs");
  const otherMetrics = data.metrics.filter((m) => m.key !== "logs");

  return (
    <DashboardCardSection
      header={{
        title: "Sistema",
        subtitle: "Resumo técnico e operacional",
        actionSlot: (
          <ButtonLink
            href={CompleteAdminPaths.SYSTEM_LOGS}
            variant="outline"
            scheme="admin"
            size="sm"
          >
            Conferir sistema <MdArrowOutward />
          </ButtonLink>
        ),
      }}
      className={clsx(styles.card, styles.cardBackground, styles[data.status])}
    >
      <div className={styles.glow} aria-hidden />

      <div className={styles.body}>
        <StatusCard
          cfg={statusCfg}
          uptime={data.uptime}
          lastUpdatedLabel={lastUpdatedLabel}
        />

        <div className={styles.metricsArea}>
          <div className={styles.metricsRow}>
            {otherMetrics.map((item) => (
              <MetricCard key={item.key} item={item} />
            ))}
          </div>

          {logsMetric && (
            <LogsCard metric={logsMetric} status={data.status} />
          )}
        </div>
      </div>
    </DashboardCardSection>
  );
};

export default SystemOverviewSection;