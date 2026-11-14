import React from "react";
import { useNavigate } from "react-router-dom";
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
import LoadingState from "@/shared/components/feedback/loader/LoadingState";
import Sparkline from "@/shared/components/display/chart/Sparkline";
import images from "@/shared/utils/ui/images/images";
import {
  formatBytes,
  formatDateTime,
  formatUptime,
  SERVICE_STATUS_LABEL,
} from "@/features/admin/helpers/formatOps";
import type {
  ServiceStatus,
  SystemServiceCheck,
} from "@/features/admin/types/adminOperations.types";
import { useGetSystemHealth } from "@/features/admin/services/operations/adminSystem.api";
import { ADMIN_SYSTEM_LOGS_PATH } from "@/shared/constants/paths/app/admin/adminPaths";
import { SYSTEM_STATUS_CONFIG } from "@/features/admin/constants/systemStatus.config";
import { sumQueues } from "@/features/admin/helpers/systemQueues";
import styles from "./AdminSystemHealthPage.module.scss";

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

const SERVICE_LINE_COLOR: Record<ServiceStatus, string> = {
  ok: "#22c55e",
  slow: "#f59e0b",
  down: "#ef4444",
};

const FINDING_TITLE = {
  info: "Informação",
  warn: "Atenção",
  critical: "Crítico",
} as const;

const meterColor = (ratio: number) =>
  ratio >= 0.9 ? "#ef4444" : ratio >= 0.75 ? "#f59e0b" : "#3b82f6";

// Sistema → Saúde: serviços, filas, Redis e processo do servidor.
const AdminSystemHealthPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: response, isLoading, isError, isFetching, refetch } = useGetSystemHealth();
  const health = response?.data;
  const onRefresh = () => void refetch();
  const onOpenLogs = () => navigate(ADMIN_SYSTEM_LOGS_PATH);

  const statusConfig = health ? SYSTEM_STATUS_CONFIG[health.status] : null;
  const StatusIcon = statusConfig?.icon;

  const queues = sumQueues(health?.queues ?? []);
  const history = health?.history ?? [];
  const serviceHistory = (key: SystemServiceCheck["key"]) =>
    history.map((sample) => ({ at: sample.at, value: sample[key] }));
  const memoryHistory = history.map((sample) => ({
    at: sample.at,
    value: sample.redisUsedBytes,
  }));
  const redis = health?.redis.snapshot;
  const heapRatio = health
    ? health.process.heapUsedBytes / health.process.heapTotalBytes
    : 0;

  const serverInfo = health
    ? [
        {
          key: "uptime",
          icon: LuClock,
          label: "Ligado há",
          value: formatUptime(health.process.uptimeSeconds),
        },
        {
          key: "env",
          icon: LuGitBranch,
          label: "Ambiente",
          value: health.process.environment,
        },
        {
          key: "rss",
          icon: LuMemoryStick,
          label: "Memória em uso",
          value: formatBytes(health.process.rssBytes),
        },
        {
          key: "heap",
          icon: LuCpu,
          label: "Heap (JavaScript)",
          value: `${formatBytes(health.process.heapUsedBytes)} / ${formatBytes(health.process.heapTotalBytes)}`,
          ratio: heapRatio,
        },
        {
          key: "sockets",
          icon: LuWifi,
          label: "Conexões em tempo real",
          value: health.process.socketClients ?? "—",
        },
        {
          key: "node",
          icon: LuSettings2,
          label: "Node.js",
          value: health.process.nodeVersion,
        },
      ]
    : [];

  const queueStats = [
    { key: "waiting", label: "Aguardando", value: queues.waiting },
    { key: "active", label: "Em andamento", value: queues.active },
    { key: "delayed", label: "Agendadas", value: queues.delayed },
    { key: "failed", label: "Com falha", value: queues.failed, danger: queues.failed > 0 },
  ];

  return (
    <>
      {isError && (
        <div className={clsx(styles.statusBanner, styles.status_critical)}>
          Não foi possível ler a saúde do sistema. O servidor pode estar fora do
          ar.
        </div>
      )}

      {isLoading && (
        <DashboardCardSection>
          <LoadingState
            icon={<LuServer />}
            title="Verificando os serviços"
            description="Consultando banco de dados, filas e serviços externos."
          />
        </DashboardCardSection>
      )}

      {health && statusConfig && StatusIcon && (
        <>
          <div
            className={clsx(
              styles.statusBanner,
              styles[`status_${health.status}`],
            )}
          >
            <StatusIcon size={28} />
            <div className={styles.statusText}>
              <p className={styles.statusTitle}>{health.statusLabel}</p>
              <p className={styles.statusSub}>
                Verificado em {formatDateTime(health.checkedAt)} · atualiza a
                cada 30 s
              </p>
            </div>
            <div className={styles.statusActions}>
              <Button
                variant="outline"
                scheme="neutral"
                size="sm"
                onClick={onRefresh}
                loading={isFetching}
                loadingText="Verificando…"
              >
                Verificar agora
              </Button>
              <Button
                variant="outline"
                scheme="warning"
                size="sm"
                onClick={onOpenLogs}
              >
                Ver logs
              </Button>
            </div>
          </div>

          <DashboardGrid columns="repeat(auto-fit, minmax(min(260px, 100%), 1fr))">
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
                      <span className={styles.serviceName}>
                        {service.label}
                      </span>
                      <span className={styles.serviceValue}>
                        {service.latencyMs !== null
                          ? `${service.latencyMs} ms`
                          : "—"}
                      </span>
                      <span
                        className={clsx(
                          styles.serviceStatus,
                          styles[`service_${service.status}`],
                        )}
                      >
                        <ServiceStatusIcon size={14} />
                        {SERVICE_STATUS_LABEL[service.status]}
                        {service.latencyMs === null && service.detail
                          ? ` · ${service.detail}`
                          : ""}
                      </span>
                    </div>
                    <Sparkline
                      className={styles.serviceTrend}
                      data={serviceHistory(service.key)}
                      color={SERVICE_LINE_COLOR[service.status]}
                      formatValue={(ms) => `${ms} ms`}
                      emptyLabel="Sem resposta"
                    />
                  </DashboardCardSection>
                </DashboardGridItem>
              );
            })}
          </DashboardGrid>

          <DashboardGrid columns="repeat(auto-fit, minmax(min(380px, 100%), 1fr))">
            <DashboardGridItem>
              <DashboardCardSection
                header={{ title: "Servidor", iconSlot: <LuServer size={20} /> }}
                className={styles.serverCard}
              >
                <div className={styles.infoGrid}>
                  {serverInfo.map(
                    ({ key, icon: InfoIcon, label, value, ratio }) => (
                      <div key={key} className={styles.infoItem}>
                        <InfoIcon size={18} className={styles.infoIcon} />
                        <div className={styles.infoBody}>
                          <span className={styles.infoLabel}>{label}</span>
                          <span className={styles.infoValue}>{value}</span>
                          {ratio !== undefined && (
                            <GenericProgressBar
                              progress={ratio * 100}
                              height={6}
                              color={meterColor(ratio)}
                            />
                          )}
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </DashboardCardSection>
            </DashboardGridItem>

            <DashboardGridItem>
              <DashboardCardSection
                header={{
                  title: "Memória do Redis",
                  iconSlot: <LuDatabase size={20} />,
                }}
                className={styles.redisCard}
              >
                {redis?.usedBytes != null ? (
                  <div className={styles.redisUsage}>
                    <div className={styles.redisTop}>
                      <div className={styles.redisFigures}>
                        <span className={styles.redisValue}>
                          {formatBytes(redis.usedBytes)}
                        </span>
                        <span className={styles.muted}>
                          {redis.maxBytes
                            ? `de ${formatBytes(redis.maxBytes)} · ${Math.round((redis.usedRatio ?? 0) * 100)}% em uso`
                            : "sem limite de memória definido"}
                        </span>
                        <span className={styles.redisPolicy}>
                          Política {redis.policy ?? "desconhecida"}
                        </span>
                      </div>
                      <img
                        className={styles.redisIllustration}
                        src={images.admin_images.system_memory_illustration}
                        alt=""
                        aria-hidden
                        draggable={false}
                      />
                    </div>
                    <GenericProgressBar
                      progress={(redis.usedRatio ?? 0) * 100}
                      height={8}
                      color={meterColor(redis.usedRatio ?? 0)}
                    />
                    {memoryHistory.length >= 2 && (
                      <div className={styles.redisTrend}>
                        <span className={styles.infoLabel}>Última hora</span>
                        <Sparkline
                          data={memoryHistory}
                          color={meterColor(redis.usedRatio ?? 0)}
                          height={64}
                          formatValue={formatBytes}
                          emptyLabel="Sem resposta"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <span className={styles.muted}>
                    Não foi possível ler o uso de memória.
                  </span>
                )}
                {health.redis.findings.map((finding) => (
                  <div
                    key={finding.code}
                    className={clsx(
                      styles.finding,
                      styles[`finding_${finding.level}`],
                    )}
                  >
                    <LuTriangleAlert size={18} />
                    <div>
                      <p className={styles.findingTitle}>
                        {FINDING_TITLE[finding.level]}
                      </p>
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
              subtitle:
                "E-mails, notificações e relatórios em segundo plano. Falhas ficam guardadas por 7 dias e também aparecem em Logs.",
              iconSlot: <LuListChecks size={20} />,
              actionSlot:
                queues.failed > 0 ? (
                  <Button
                    variant="outline"
                    scheme="admin"
                    size="sm"
                    onClick={onOpenLogs}
                  >
                    Ver falhas
                  </Button>
                ) : undefined,
            }}
          >
            <div className={styles.queueSummary}>
              {queueStats.map(({ key, label, value, danger }) => (
                <div key={key} className={styles.queueStat}>
                  <span className={styles.infoLabel}>{label}</span>
                  <span className={clsx(styles.queueValue, danger && styles.queueValueDanger)}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </DashboardCardSection>
        </>
      )}
    </>
  );
};

export default AdminSystemHealthPage;
