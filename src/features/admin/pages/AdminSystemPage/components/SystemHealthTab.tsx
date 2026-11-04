import React from "react";
import clsx from "clsx";
import {
  LuCircleCheck,
  LuCircleX,
  LuClock,
  LuCloud,
  LuCpu,
  LuDatabase,
  LuGitBranch,
  LuLayers,
  LuListChecks,
  LuMemoryStick,
  LuServer,
  LuSettings2,
  LuTriangleAlert,
  LuWifi,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import DashboardGrid from "@/shared/components/layout/dashboard/DashboardGrid";
import DashboardGridItem from "@/shared/components/layout/dashboard/DashboardGridItem";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import Button from "@/shared/components/controls/toggle/button/Button";
import { formatBytes, formatDateTime, formatUptime, SERVICE_STATUS_LABEL } from "@/features/admin/helpers/formatOps";
import type { ServiceStatus, SystemHealth, SystemServiceCheck } from "@/features/admin/types/adminOperations.types";
import { SYSTEM_STATUS_CONFIG } from "../../AdminDashboardPage/constants/systemStatus.config";
import { sumQueues } from "../helpers/systemQueues";
import styles from "../AdminSystemPage.module.scss";

const SERVICE_ICON: Record<SystemServiceCheck["key"], IconType> = {
  database: LuDatabase,
  redis: LuLayers,
  storage: LuCloud,
};

const SERVICE_STATUS_ICON: Record<ServiceStatus, IconType> = {
  ok: LuCircleCheck,
  slow: LuClock,
  down: LuCircleX,
};

const FINDING_TITLE = { info: "Informação", warn: "Atenção", critical: "Crítico" } as const;

const meterColor = (ratio: number) => (ratio >= 0.9 ? "#ef4444" : ratio >= 0.75 ? "#f59e0b" : "#3b82f6");

interface SystemHealthTabProps {
  health: SystemHealth | undefined;
  isLoading: boolean;
  isError: boolean;
  isFetching: boolean;
  onRefresh: () => void;
  onOpenLogs: () => void;
}

const SystemHealthTab: React.FC<SystemHealthTabProps> = ({ health, isLoading, isError, isFetching, onRefresh, onOpenLogs }) => {
  const statusConfig = health ? SYSTEM_STATUS_CONFIG[health.status] : null;
  const StatusIcon = statusConfig?.icon;

  const queues = sumQueues(health?.queues ?? []);
  const redis = health?.redis.snapshot;
  const heapRatio = health ? health.process.heapUsedBytes / health.process.heapTotalBytes : 0;

  const serverInfo = health
    ? [
        { key: "uptime", icon: LuClock, label: "Ligado há", value: formatUptime(health.process.uptimeSeconds) },
        { key: "env", icon: LuGitBranch, label: "Ambiente", value: health.process.environment },
        { key: "rss", icon: LuMemoryStick, label: "Memória em uso", value: formatBytes(health.process.rssBytes) },
        {
          key: "heap",
          icon: LuCpu,
          label: "Heap (JavaScript)",
          value: `${formatBytes(health.process.heapUsedBytes)} / ${formatBytes(health.process.heapTotalBytes)}`,
          ratio: heapRatio,
        },
        { key: "sockets", icon: LuWifi, label: "Conexões em tempo real", value: health.process.socketClients ?? "—" },
        { key: "node", icon: LuSettings2, label: "Node.js", value: health.process.nodeVersion },
      ]
    : [];

  const queueStats = [
    { key: "waiting", label: "Aguardando", value: queues.waiting },
    { key: "active", label: "Em andamento", value: queues.active },
    { key: "delayed", label: "Agendadas", value: queues.delayed },
  ];

  return (
    <>
      {isError && <div className={clsx(styles.statusBanner, styles.status_critical)}>Não foi possível ler a saúde do sistema. O servidor pode estar fora do ar.</div>}

      {isLoading && <DashboardCardSection>Verificando os serviços…</DashboardCardSection>}

      {health && statusConfig && StatusIcon && (
        <>
          <div className={clsx(styles.statusBanner, styles[`status_${health.status}`])}>
            <StatusIcon size={28} />
            <div className={styles.statusText}>
              <p className={styles.statusTitle}>{health.statusLabel}</p>
              <p className={styles.statusSub}>Verificado em {formatDateTime(health.checkedAt)} · atualiza a cada 30 s</p>
            </div>
            <div className={styles.statusActions}>
              <Button variant="outline" scheme="neutral" size="sm" onClick={onRefresh} loading={isFetching} loadingText="Verificando…">
                Verificar agora
              </Button>
              <Button variant="outline" scheme="admin" size="sm" onClick={onOpenLogs}>
                Ver logs
              </Button>
            </div>
          </div>

          <DashboardGrid columns="repeat(auto-fit, minmax(260px, 1fr))">
            {health.services.map((service) => {
              const ServiceIcon = SERVICE_ICON[service.key];
              const ServiceStatusIcon = SERVICE_STATUS_ICON[service.status];
              return (
                <DashboardGridItem key={service.key}>
                  <DashboardCardSection className={styles.serviceCard}>
                    <div className={styles.serviceIcon}>
                      <ServiceIcon size={22} />
                    </div>
                    <div className={styles.serviceBody}>
                      <span className={styles.serviceName}>{service.label}</span>
                      <span className={styles.serviceValue}>{service.latencyMs !== null ? `${service.latencyMs} ms` : "—"}</span>
                      <span className={clsx(styles.serviceStatus, styles[`service_${service.status}`])}>
                        <ServiceStatusIcon size={14} />
                        {SERVICE_STATUS_LABEL[service.status]}
                        {service.latencyMs === null && service.detail ? ` · ${service.detail}` : ""}
                      </span>
                    </div>
                  </DashboardCardSection>
                </DashboardGridItem>
              );
            })}
          </DashboardGrid>

          <DashboardGrid columns="repeat(auto-fit, minmax(340px, 1fr))">
            <DashboardGridItem>
              <DashboardCardSection header={{ title: "Servidor", iconSlot: <LuServer size={20} /> }}>
                <div className={styles.infoGrid}>
                  {serverInfo.map(({ key, icon: InfoIcon, label, value, ratio }) => (
                    <div key={key} className={styles.infoItem}>
                      <InfoIcon size={18} className={styles.infoIcon} />
                      <div className={styles.infoBody}>
                        <span className={styles.infoLabel}>{label}</span>
                        <span className={styles.infoValue}>{value}</span>
                        {ratio !== undefined && <GenericProgressBar progress={ratio * 100} height={6} color={meterColor(ratio)} />}
                      </div>
                    </div>
                  ))}
                </div>
              </DashboardCardSection>
            </DashboardGridItem>

            <DashboardGridItem>
              <DashboardCardSection header={{ title: "Memória do Redis", iconSlot: <LuDatabase size={20} /> }}>
                {redis?.usedBytes != null ? (
                  <div className={styles.redisUsage}>
                    <GenericProgressBar progress={(redis.usedRatio ?? 0) * 100} height={10} color={meterColor(redis.usedRatio ?? 0)} />
                    <span className={styles.muted}>
                      {formatBytes(redis.usedBytes)}
                      {redis.maxBytes ? ` de ${formatBytes(redis.maxBytes)}` : ""} · política {redis.policy ?? "?"}
                    </span>
                  </div>
                ) : (
                  <span className={styles.muted}>Não foi possível ler o uso de memória.</span>
                )}
                {health.redis.findings.map((finding) => (
                  <div key={finding.code} className={clsx(styles.finding, styles[`finding_${finding.level}`])}>
                    <LuTriangleAlert size={18} />
                    <div>
                      <p className={styles.findingTitle}>{FINDING_TITLE[finding.level]}</p>
                      <p className={styles.findingText}>{finding.message}</p>
                    </div>
                  </div>
                ))}
              </DashboardCardSection>
            </DashboardGridItem>
          </DashboardGrid>

          <DashboardCardSection
            header={{
              title: "Filas de tarefas",
              subtitle: "E-mails, notificações e relatórios em segundo plano. Falhas ficam guardadas por 7 dias e também aparecem em Logs.",
              iconSlot: <LuListChecks size={20} />,
              actionSlot:
                queues.failed > 0 ? (
                  <Button variant="outline" scheme="admin" size="sm" onClick={onOpenLogs}>
                    Ver falhas
                  </Button>
                ) : undefined,
            }}
          >
            <div className={styles.queueSummary}>
              {queueStats.map(({ key, label, value }) => (
                <div key={key} className={styles.queueStat}>
                  <span className={styles.infoLabel}>{label}</span>
                  <span className={styles.queueValue}>{value}</span>
                </div>
              ))}
              <div className={styles.queueStat}>
                <span className={styles.infoLabel}>Com falha</span>
                <span className={queues.failed > 0 ? styles.failedBadge : styles.queueValue}>{queues.failed}</span>
              </div>
            </div>
          </DashboardCardSection>
        </>
      )}
    </>
  );
};

export default SystemHealthTab;
