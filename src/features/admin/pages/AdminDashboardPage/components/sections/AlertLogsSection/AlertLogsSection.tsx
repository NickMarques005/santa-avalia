import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { LuShieldAlert } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { ADMIN_SYSTEM_LOGS_PATH } from "@/shared/constants/paths/app/admin/adminPaths";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { useGetLogSummary, useListAdminLogs } from "@/features/admin/services/operations/adminLogs.api";
import { LOG_CATEGORY_LABEL, LOG_LEVEL_CONFIG } from "@/features/admin/pages/system/AdminSystemLogsPage/constants/adminLogs.options";
import type { AdminLogItem } from "@/features/admin/types/adminOperations.types";
import styles from "./AlertLogsSection.module.scss";

type AlertLevel = "error" | "warn";
type AlertFilter = "all" | AlertLevel;

const PREVIEW_COUNT = 8;
const LEVELS: AlertLevel[] = ["error", "warn"];

/** Últimos avisos e erros registrados (`admin/logs`); a contagem é das últimas 24h. */
const AlertLogsSection: React.FC = () => {
  const [filter, setFilter] = useState<AlertFilter>("all");
  const { data: summary } = useGetLogSummary();
  const errors = useListAdminLogs({ level: "error", limit: PREVIEW_COUNT }, { enabled: filter !== "warn" });
  const warns = useListAdminLogs({ level: "warn", limit: PREVIEW_COUNT }, { enabled: filter !== "error" });

  const logs = useMemo<AdminLogItem[]>(() => {
    const merged = [
      ...(filter !== "warn" ? errors.data?.data ?? [] : []),
      ...(filter !== "error" ? warns.data?.data ?? [] : []),
    ];
    return merged.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, PREVIEW_COUNT);
  }, [filter, errors.data, warns.data]);

  const last24h = summary?.data?.last24h;
  const isLoading = (filter !== "warn" && errors.isLoading) || (filter !== "error" && warns.isLoading);

  return (
    <DashboardCardSection
      header={{
        title: "Alertas Recentes",
        subtitle: last24h ? `${last24h.error} erros · ${last24h.warn} avisos nas últimas 24h` : "Erros e avisos do sistema",
        actionSlot: (
          <ButtonLink to={ADMIN_SYSTEM_LOGS_PATH} variant="outline" scheme="admin" size="sm">
            Ver <MdArrowOutward />
          </ButtonLink>
        ),
      }}
    >
      <div className={styles.wrapper}>
        <div className={styles.levelRow} role="group" aria-label="Filtrar por nível">
          {LEVELS.map((level) => {
            const cfg = LOG_LEVEL_CONFIG[level];
            const Icon = cfg.icon;
            const active = filter === level;
            return (
              <button
                key={level}
                type="button"
                aria-pressed={active}
                className={clsx(styles.levelBadge, active && styles.levelBadgeActive)}
                style={active ? { color: cfg.color, background: cfg.bg, borderColor: cfg.border } : undefined}
                onClick={() => setFilter(active ? "all" : level)}
              >
                <Icon size={12} />
                {cfg.label}
                <span className={styles.levelCount}>{last24h?.[level] ?? "—"}</span>
              </button>
            );
          })}
        </div>

        {isLoading ? (
          <SkeletonCardList items={PREVIEW_COUNT} cardHeight="52px" />
        ) : logs.length === 0 ? (
          <EmptyStateFallback
            icon={<LuShieldAlert />}
            size="small"
            title="Nenhum alerta encontrado"
            description="Nenhum erro ou aviso registrado nos últimos 30 dias."
          />
        ) : (
          <div className={styles.list}>
            {logs.map((log, i) => {
              const cfg = LOG_LEVEL_CONFIG[log.level];
              const Icon = cfg.icon;
              return (
                <motion.div
                  key={log.id}
                  className={styles.row}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className={styles.rowIcon} style={{ color: cfg.color, background: cfg.bg }}>
                    <Icon size={14} />
                  </span>
                  <div className={styles.rowBody}>
                    <span className={styles.rowMessage} title={log.message}>{log.message}</span>
                    <span className={styles.rowMeta}>
                      {LOG_CATEGORY_LABEL[log.category]} · {formatRelativeTimeFromNow(log.createdAt)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardCardSection>
  );
};

export default AlertLogsSection;
