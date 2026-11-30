import React from "react";
import { motion } from "framer-motion";
import { LuFileText } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import AdminReportInlineCard from "@/features/admin/pages/AdminDashboardPage/components/AdminReportInlineCard";
import { useListAdminReports } from "@/features/admin/services/reportManagement/useListAdminReports.api";
import { useAdminReportCardActions } from "@/features/admin/hooks/useAdminReportCardActions";
import AdminReportActionPanels from "@/features/admin/components/AdminReportActionPanels";
import styles from "./AdminReportsSection.module.scss";

const PREVIEW_COUNT = 5;

/** Últimos relatórios gerados no sistema, com as ações do menu feitas aqui mesmo (painéis e confirmação). */
const AdminReportsSection: React.FC = () => {
  const { data, isLoading } = useListAdminReports({ limit: PREVIEW_COUNT, sort: "date_desc" });
  const actions = useAdminReportCardActions();
  const reports = data?.data ?? [];

  return (
    <>
      <DashboardCardSection
        header={{
          title: "Relatórios Recentes",
          subtitle: "Últimos gerados no sistema",
          actionSlot: (
            <ButtonLink to={CompleteAdminPaths.MANAGE_REPORTS} variant="outline" scheme="admin" size="sm">
              Ver Todos <MdArrowOutward />
            </ButtonLink>
          ),
        }}
        style={{ flex: "1 1 0%" }}
      >
        {isLoading ? (
          <SkeletonCardList items={PREVIEW_COUNT} cardHeight="64px" />
        ) : reports.length === 0 ? (
          <EmptyStateFallback
            icon={<LuFileText />}
            size="small"
            title="Nenhum relatório encontrado"
            description="Ainda não há relatórios gerados no sistema."
          />
        ) : (
          <div className={styles.list}>
            {reports.map((report, i) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.055, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <AdminReportInlineCard report={report} onAction={actions.handleCardAction} />
              </motion.div>
            ))}
          </div>
        )}
      </DashboardCardSection>

      <AdminReportActionPanels actions={actions} />
    </>
  );
};

export default AdminReportsSection;
