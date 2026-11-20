import React, { useState } from "react";
import { getReportOriginInfo } from "@/features/reports/constants/reportContext.constants";
import { LuCalendarDays, LuDownload, LuLink, LuRefreshCw, LuTrash2, LuTriangleAlert, LuX } from "react-icons/lu";
import clsx from "clsx";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import ReportContentPreview from "@/features/reports/components/ReportContentPreview";
import { useGetReportPreview } from "@/features/reports/services/useGetReportPreview.api";
import { REPORT_FORMAT_IMAGES, REPORT_FORMAT_LABELS } from "@/features/reports/constants/reportFormatImages";
import { getReportOrigin } from "@/features/reports/helpers/getReportOrigin";
import { getReportSubject } from "@/features/reports/helpers/getReportSubject";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import { formatFullDateTime } from "@/shared/utils/date/formatDate";
import { ReportOriginBadge, ReportStatusBadge, ReportTypeBadge } from "@/features/admin/components/_badges/ReportBadges";
import type { AdminReportCardActionHandler } from "@/features/admin/components/_cards/adminReportCard.types";
import type { AdminReportItem } from "@/features/admin/types/adminReport.types";
import type { ReportDetailsTab } from "@/features/admin/hooks/useAdminReportCardActions";
import styles from "./ReportDetailsFloatingPanel.module.scss";

interface ReportDetailsFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  report?: AdminReportItem;
  initialTab?: ReportDetailsTab;
  onAction: AdminReportCardActionHandler;
}

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className={styles.row}>
    <dt className={styles.rowLabel}>{label}</dt>
    <dd className={styles.rowValue}>{children}</dd>
  </div>
);

interface PanelBodyProps extends Omit<ReportDetailsFloatingPanelProps, "isOpen" | "report"> {
  report: AdminReportItem;
}

// Monta do zero a cada abertura (dentro do BaseFloatingPanel): a aba inicial vale só para essa abertura.
const PanelBody: React.FC<PanelBodyProps> = ({ report, initialTab = "details", onClose, onAction }) => {
  const [tab, setTab] = useState<ReportDetailsTab>(initialTab);

  const hasFile = report.status === "persisted" || report.status === "ready";
  const canShare = report.status === "persisted" && !report.restrictedSelfService;
  const canTrash = report.status === "persisted" || report.status === "failed";
  const subject = getReportSubject(report);

  const { data: previewResponse, isLoading: isPreviewLoading } = useGetReportPreview(report.id, tab === "preview" && hasFile);
  const previewContent = previewResponse?.data?.content ?? null;

  // Ação e fecha: o painel de detalhe some antes do confirm/painel de links abrir.
  const run = (action: Parameters<AdminReportCardActionHandler>[0]) => {
    onClose();
    onAction(action, report);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <img className={styles.formatIcon} src={REPORT_FORMAT_IMAGES[report.format]} alt={REPORT_FORMAT_LABELS[report.format]} />
        <div className={styles.headerText}>
          <h2 className={styles.title} title={report.title}>{report.title}</h2>
          <div className={styles.badges}>
            <ReportTypeBadge type={report.type} />
            <ReportStatusBadge status={report.status} />
            <ReportOriginBadge origin={getReportOrigin(report)} />
          </div>
        </div>
        <IconToggleButton icon={LuX} iconSize={20} ariaLabel="Fechar" onClick={onClose} variant="glass" radius="circle" />
      </header>

      <div className={styles.tabs} role="tablist">
        {(["details", "preview"] as const).map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={clsx(styles.tab, tab === id && styles.tabActive)}
            onClick={() => setTab(id)}
          >
            {id === "details" ? "Detalhes" : "Pré-visualização"}
          </button>
        ))}
      </div>

      <div className={styles.body}>
        {tab === "details" ? (
          <>
            {report.status === "failed" && (
              <div className={styles.error}>
                <p className={styles.errorText}>
                  <LuTriangleAlert size={16} />
                  <span>{report.errorMessage || "Não foi possível gerar o relatório."}</span>
                </p>
                <Button variant="filled" scheme="danger" size="sm" leftIcon={LuRefreshCw} onClick={() => run("retry")}>
                  Tentar novamente
                </Button>
              </div>
            )}
            {report.isStuck && (
              <p className={styles.warning}>
                Este relatório está sem andamento há mais de 15 minutos. A recuperação automática tenta de novo sozinha.
              </p>
            )}

            <dl className={styles.list}>
              <Row label={getReportOriginInfo(report).label}>{getReportOriginInfo(report).name ?? "—"}</Row>
              {subject && <Row label="Assunto">{subject.label}</Row>}
              <Row label="Formato">{REPORT_FORMAT_LABELS[report.format]}</Row>
              <Row label="Tamanho">{formatReportFileSize(report.fileSizeKb)}</Row>
              <Row label="Criado por">{report.createdByName ?? "Usuário removido"}</Row>
              <Row label="Criado em">{report.createdAt ? formatFullDateTime(report.createdAt) : "—"}</Row>
              <Row label="Atualizado em">{report.updatedAt ? formatFullDateTime(report.updatedAt) : "—"}</Row>
              <Row label="Último download">{report.lastDownloadedAt ? formatFullDateTime(report.lastDownloadedAt) : "Nunca baixado"}</Row>
              <Row label="Links ativos">{report.activeShareCount}</Row>
              {report.blocks && <Row label="Blocos">{report.blocks.length}</Row>}
              {report.expiresAt && <Row label="Expira em">{formatFullDateTime(report.expiresAt)}</Row>}
            </dl>
          </>
        ) : !hasFile ? (
          <p className={styles.muted}>A pré-visualização fica disponível quando o relatório estiver pronto.</p>
        ) : isPreviewLoading ? (
          <div className={styles.loader}><BaseLoader color="#3b82f6" size={28} /></div>
        ) : previewContent ? (
          <ReportContentPreview content={previewContent} format={report.format} />
        ) : (
          <p className={styles.muted}>Este relatório não tem pré-visualização. Baixe o arquivo para ver o conteúdo.</p>
        )}
      </div>

      <footer className={styles.footer}>
        {canTrash && (
          <Button variant="ghost" scheme="danger" size="md" leftIcon={LuTrash2} onClick={() => run("trash")}>
            Mover para a lixeira
          </Button>
        )}
        <div className={styles.footerRight}>
          {report.eventId && (
            <Button variant="outline" scheme="neutral" size="md" leftIcon={LuCalendarDays} onClick={() => run("go_event")}>
              Ir para o evento
            </Button>
          )}
          {canShare && (
            <Button variant="outline" scheme="neutral" size="md" leftIcon={LuLink} onClick={() => run("share")}>
              Links
            </Button>
          )}
          {hasFile && (
            <Button variant="filled" scheme="admin" size="md" leftIcon={LuDownload} onClick={() => onAction("download", report)}>
              Baixar
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
};

const ReportDetailsFloatingPanel: React.FC<ReportDetailsFloatingPanelProps> = ({ isOpen, report, ...rest }) => (
  <BaseFloatingPanel isOpen={isOpen} onClose={rest.onClose} size="lg">
    {report && <PanelBody report={report} {...rest} />}
  </BaseFloatingPanel>
);

export default ReportDetailsFloatingPanel;
