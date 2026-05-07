import React, { useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuShieldAlert } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { SystemLog } from "@/shared/types/features/logs/log.types";
import {
  useAlertLogsFilter,
  AlertLevelFilter,
  AlertContextFilter,
} from "../../../hooks/useAlertLogsFilter";
import AlertLogsControls from "./components/AlertLogsControls/AlertLogsControls";
import AlertLogCard from "@/shared/components/display/card/log/AlertLogCard/AlertLogCard";
import styles from "./AlertLogsSection.module.scss";
import AlertLevelFilterRow from "./components/AlertLevelFilterRow";

const PREVIEW_COUNT = 20;

interface AlertLogsSectionProps {
  logs: SystemLog[];
  onViewAll?: () => void;
}

const AlertLogsSection: React.FC<AlertLogsSectionProps> = ({ logs }) => {
  const {
    filtered,
    counts,
    levelFilter,
    contextFilter,
    setLevelFilter,
    setContextFilter,
    toggleLevel,
  } = useAlertLogsFilter(logs);

  const preview = filtered.slice(0, PREVIEW_COUNT);
  const hasMore = filtered.length > PREVIEW_COUNT;

  const handleLevelChange = useCallback(
    (v: string) => setLevelFilter(v as AlertLevelFilter),
    [setLevelFilter],
  );
  const handleContextChange = useCallback(
    (v: string) => setContextFilter(v as AlertContextFilter),
    [setContextFilter],
  );

  return (
    <DashboardCardSection
      header={{
        title: "Alertas Recentes",
        subtitle: `${counts.byLevel.error} erros · ${counts.byLevel.warn} avisos`,
        actionSlot: (
          <ButtonLink
            href={CompleteAdminPaths.ACTIVITY_LOGS}
            variant="outline"
            scheme="admin"
            size="sm"
          >
            Ver <MdArrowOutward />
          </ButtonLink>
        ),
      }}
    >
      <div className={styles.wrapper}>
        <AlertLogsControls
          levelFilter={levelFilter}
          contextFilter={contextFilter}
          onLevelChange={handleLevelChange}
          onContextChange={handleContextChange}
        />

        <AlertLevelFilterRow
          activeLevel={levelFilter}
          counts={counts}
          onToggle={toggleLevel}
        />

        {preview.length === 0 ? (
          <EmptyStateFallback
            icon={<LuShieldAlert />}
            size="small"
            title="Nenhum alerta encontrado"
            description="Não há registros para os filtros selecionados."
          />
        ) : (
          <div className={styles.list}>
            <AnimatePresence mode="popLayout">
              {preview.map((log, i) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{
                    delay: i * 0.04,
                    duration: 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  layout
                >
                  <AlertLogCard log={log} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {hasMore && (
          <p className={styles.overflowNote}>
            +{filtered.length - PREVIEW_COUNT} registros adicionais
          </p>
        )}
      </div>
    </DashboardCardSection>
  );
};

export default AlertLogsSection;
