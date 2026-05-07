import React from "react";
import { motion } from "framer-motion";
import { LuFileText } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import AdminReportInlineCard from "@/shared/components/display/card/admin/AdminReportInlineCard";
import { ReportItem } from "@/shared/types/features/report/report.types";
import styles from "./AdminReportsSection.module.scss";

// ─── Types ───────────────────────────────────────────────────────────────────

type ReportAction = "view" | "download" | "delete";

interface AdminReportsSectionProps {
  reports: ReportItem[];
  onAction?: (value: ReportAction, report: ReportItem) => void;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const PREVIEW_COUNT = 10;

// ─── Component ───────────────────────────────────────────────────────────────

const AdminReportsSection: React.FC<AdminReportsSectionProps> = ({
  reports,
  onAction,
}) => {
  const preview = reports.slice(0, PREVIEW_COUNT);

  return (
    <DashboardCardSection
      header={{
        title: "Relatórios Recentes",
        subtitle: "Últimos gerados no sistema",
        actionSlot: (
          <ButtonLink
            href={CompleteAdminPaths.EVALUATION_REPORTS}
            variant="outline"
            scheme="admin"
            size="sm"
          >
            Ver Todos <MdArrowOutward />
          </ButtonLink>
        ),
      }}
      style={{ flex: "1 1 0%" }}
    >
      {reports.length === 0 ? (
        <EmptyStateFallback
          icon={<LuFileText />}
          size="small"
          title="Nenhum relatório encontrado"
          description="Ainda não há relatórios gerados no sistema."
        />
      ) : (
        <div className={styles.list}>
          {preview.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: i * 0.055,
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <AdminReportInlineCard
                report={report}
                detailPath={""}
                onAction={onAction}
              />
            </motion.div>
          ))}
        </div>
      )}
    </DashboardCardSection>
  );
};

export default AdminReportsSection;