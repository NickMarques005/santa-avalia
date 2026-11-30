import React from "react";
import { LuDownload } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { formatCompactRelativeTime } from "@/shared/utils/date/formatDate";
import { REPORT_FORMAT_CONFIG } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/constants/reportFormat.config";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import useListReports from "@/features/reports/services/useListReports.api";
import useReportActions, { canDownloadReport } from "@/features/reports/hooks/useReportActions";
import styles from "./CreateReportRecent.module.scss";

const RECENT_LIMIT = 3;

// "Gerados recentemente": os últimos relatórios salvos do usuário (os mesmos da biblioteca).
const CreateReportRecent: React.FC = () => {
  const { navigateTo } = useNavigationHelper();
  const { handleDownload } = useReportActions();
  const { data } = useListReports({ limit: RECENT_LIMIT, sort: "date_desc" });
  const reports = data?.data ?? [];

  if (reports.length === 0) return null;

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <h3 className={styles.title}>Gerados recentemente</h3>
        <Button 
          scheme="primary"
          variant="ghost"
          onClick={() => navigateTo(CompleteDesktopPaths.LIBRARY_REPORTS)}
        >
          Ver biblioteca completa
        </Button>
      </header>

      <ul className={styles.list}>
        {reports.map((report) => {
          const { icon: FormatIcon, label: formatLabel } = REPORT_FORMAT_CONFIG[report.format];
          return (
            <li key={report.id} className={styles.row}>
              <span className={styles.fileIcon}>
                <FormatIcon size={18} />
              </span>
              <span className={styles.name} title={report.title}>
                {report.title}
              </span>
              <span className={styles.tag}>{TYPE_CONFIG[report.type].label}</span>
              <span className={styles.tag}>{formatLabel}</span>
              <span className={styles.time}>
                {report.createdAt ? formatCompactRelativeTime(report.createdAt) : "—"}
              </span>
              <Button
                scheme="neutral"
                variant="ghost"
                size="sm"
                leftIcon={LuDownload}
                disabled={!canDownloadReport(report)}
                onClick={() => handleDownload(report)}
              >
                Baixar
              </Button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default CreateReportRecent;
