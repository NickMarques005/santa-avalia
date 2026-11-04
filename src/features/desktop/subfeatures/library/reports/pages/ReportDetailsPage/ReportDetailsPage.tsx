import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { LuArrowLeft, LuChevronRight } from "react-icons/lu";
import { FaChartSimple } from "react-icons/fa6";
import styles from "./ReportDetailsPage.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { getReportHighlights } from "@/features/reports/helpers/getReportHighlights";
import useGetReportStatus from "@/features/reports/services/useGetReportStatus.api";
import useGetReportPreview from "@/features/reports/services/useGetReportPreview.api";
import useListReportShares from "@/features/reports/services/useListReportShares.api";
import { useReportSocketStatus } from "@/features/reports/hooks/useReportSocketStatus";
import useReportActions, { canDownloadReport, canShareReport } from "@/features/reports/hooks/useReportActions";
import ReportShareLinkFloatingPanel from "@/features/reports/components/ReportShareLinkFloatingPanel";
import ReportTemplateFloatingPanel from "@/features/templates/components/report/ReportTemplateFloatingPanel";
import { configFromReport, initialFromConfig } from "@/features/reports/helpers/reportPreset.helpers";
import ReportDetailsHeader from "./components/ReportDetailsHeader";
import ReportDetailsHighlights from "./components/ReportDetailsHighlights";
import ReportPreviewCard from "./components/ReportPreviewCard";
import ReportInfoCard from "./components/ReportInfoCard";
import ReportShareCard from "./components/ReportShareCard";
import ReportActivityCard from "./components/ReportActivityCard";

const IN_PROGRESS_STATUSES = ["requested", "generating"];

const ReportDetailsPage: React.FC = () => {
  const { reportId } = useParams<{ reportId: string }>();
  const { navigateTo } = useNavigationHelper();
  const { data, isLoading, isError, refetch, isFetching } = useGetReportStatus(reportId);
  const { handleDownload, handleShare, handleDelete, isDownloading, confirmationProps, sharePanelProps } =
    useReportActions();
  const [isSaveTemplateOpen, setIsSaveTemplateOpen] = useState(false);

  const report = data?.data;

  // Relatório ainda sendo gerado: o socket atualiza o status (e a prévia/ações liberam sozinhas quando ficar pronto).
  useReportSocketStatus(report && IN_PROGRESS_STATUSES.includes(report.status) ? report.id : null);

  const previewEnabled = !!report && canDownloadReport(report);
  const preview = useGetReportPreview(reportId, previewEnabled);
  const content = preview.data?.data?.content;
  const highlights = useMemo(() => getReportHighlights(content), [content]);

  const shares = useListReportShares(reportId, !!report && canShareReport(report));

  const backToLibrary = () => navigateTo(CompleteDesktopPaths.LIBRARY_REPORTS);

  if (isLoading) {
    return (
      <div className={styles.center} role="status" aria-live="polite">
        <BaseLoader size={36} color="#999" />
      </div>
    );
  }

  if (isError || !report) {
    return (
      <div className={styles.center}>
        <EmptyStateFallback
          icon={<FaChartSimple />}
          title="Relatório não encontrado."
          description="Ele pode ter sido excluído ou você não tem acesso a ele."
          size="small"
          variant="minimal"
          cta={
            <div className={styles.actions}>
              <Button scheme="primary" variant="outline" loading={isFetching} onClick={() => refetch()}>
                Tentar novamente
              </Button>
              <Button scheme="neutral" variant="ghost" leftIcon={LuArrowLeft} onClick={backToLibrary}>
                Voltar à biblioteca
              </Button>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <nav className={styles.topBar} aria-label="breadcrumb">
        <IconToggleButton
          icon={LuArrowLeft}
          iconSize={20}
          ariaLabel="Voltar para relatórios"
          onClick={backToLibrary}
          variant="ghost"
          scheme="neutral"
          size="md"
        />
        <button type="button" className={styles.crumbLink} onClick={backToLibrary}>
          Relatórios
        </button>
        <LuChevronRight size={14} className={styles.crumbSeparator} aria-hidden />
        <span className={styles.crumbCurrent} title={report.title} aria-current="page">
          {report.title}
        </span>
      </nav>

      <div className={styles.layout}>
        <div className={styles.main}>
          <ReportDetailsHeader
            report={report}
            isDownloading={isDownloading}
            onDownload={() => handleDownload(report)}
            onShare={() => handleShare(report)}
            onSaveAsTemplate={() => setIsSaveTemplateOpen(true)}
            onDelete={() => handleDelete(report, { onDeleted: backToLibrary })}
          />

          {report.status === "failed" && report.errorMessage && (
            <p className={styles.error} role="alert">
              {report.errorMessage}
            </p>
          )}

          <ReportDetailsHighlights highlights={highlights} accentColor={TYPE_CONFIG[report.type].accent} />

          <ReportPreviewCard
            report={report}
            content={content}
            isLoading={preview.isLoading}
            isError={preview.isError}
            onRetry={() => preview.refetch()}
          />
        </div>

        <aside className={styles.side}>
          <ReportInfoCard report={report} />
          <ReportShareCard
            report={report}
            shares={shares.data?.data}
            isLoading={shares.isLoading}
            onCreate={() => handleShare(report)}
          />
          <ReportActivityCard report={report} shares={shares.data?.data} />
        </aside>
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
      <ReportShareLinkFloatingPanel {...sharePanelProps} />
      <ReportTemplateFloatingPanel
        isOpen={isSaveTemplateOpen}
        onClose={() => setIsSaveTemplateOpen(false)}
        prefill={{ config: initialFromConfig(configFromReport(report)) }}
      />
    </div>
  );
};

export default ReportDetailsPage;
