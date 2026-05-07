import React from "react";
import { motion } from "framer-motion";
import { LuActivity, LuArrowRight } from "react-icons/lu";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import { AdminLogsSectionProps } from "./types";
import styles from "./AdminLogsSection.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import AdminLogInlineCard from "@/shared/components/display/card/admin/AdminLogInlineCard";

const PREVIEW_COUNT = 5;

const AdminLogsSection: React.FC<AdminLogsSectionProps> = ({ logs }) => {
  const preview = logs.slice(0, PREVIEW_COUNT);

  return (
    <DashboardCardSection
      header={{
        title: "Logs Recentes",
        subtitle: "Trilha de auditoria do sistema",
        actionSlot: (
          <ButtonLink
            href={CompleteAdminPaths.ACTIVITY_LOGS}
            variant="outline"
            scheme="admin"
            size="sm"
          >
            Ver todos <LuArrowRight/>
          </ButtonLink>
        ),
      }}
      style={{ flex: "1 1 0%" }}
    >
      {logs.length === 0 ? (
        <EmptyStateFallback
          icon={<LuActivity />}
          size="small"
          title="Nenhum log encontrado"
          description="Ainda não há registros de auditoria no sistema."
        />
      ) : (
        <div className={styles.list}>
          {preview.map((log, i) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: i * 0.055,
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <AdminLogInlineCard log={log} />
            </motion.div>
          ))}
        </div>
      )}
    </DashboardCardSection>
  );
};

export default AdminLogsSection;
