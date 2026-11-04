import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
    LuCheck, LuX, LuFileText, LuFileSpreadsheet, LuChartBarBig,
    LuInbox, LuUser, LuCalendar,
} from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { ReportItem, ReportFormatType } from "@/features/reports/types/report.types";
import { formatFileSize } from "@/shared/utils/file/fileValidation";
import styles from "./ReportsPendingQueueSection.module.scss";
import clsx from "clsx";

// "Pendente" = ainda no pipeline de geração (progress/RDN-reports-postevento.md §4) —
// não existe um passo de aprovação humana na RDN; isso só reflete o estado do job.
const PENDING_STATUSES: ReportItem["status"][] = ["requested", "generating"];

interface ReportsPendingQueueSectionProps {
    reports: ReportItem[];
    onApprove?: (id: string) => void;
    onReject?: (id: string) => void;
    onViewAll?: () => void;
}

const FORMAT_CONFIG: Record<ReportFormatType, {
    label: string; color: string; bg: string; border: string;
    icon: React.FC<{ size?: number }>;
}> = {
    pdf:  { label: "PDF",  color: "#dc2626", bg: "#fff1f2", border: "#fecaca", icon: LuChartBarBig },
    xlsx: { label: "XLSX", color: "#059669", bg: "#f0fdf4", border: "#6ee7b7", icon: LuFileSpreadsheet },
    csv:  { label: "CSV",  color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe", icon: LuFileText },
    docx: { label: "Word", color: "#2b579a", bg: "#eef3fb", border: "#c3d3ee", icon: LuFileText },
};

function relativeTime(iso?: string): string {
    if (!iso) return "";
    const diff = Date.now() - new Date(iso).getTime();
    const m = Math.floor(diff / 60_000);
    if (m < 1)  return "agora";
    if (m < 60) return `${m}min atrás`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h atrás`;
    return `${Math.floor(h / 24)}d atrás`;
}

function formatDate(iso?: string): string {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

const ReportsPendingQueueSection: React.FC<ReportsPendingQueueSectionProps> = ({
    reports,
    onApprove,
    onReject,
}) => {
    const pending = useMemo(() =>
        reports
            .filter(r => PENDING_STATUSES.includes(r.status))
            .sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime())
            .slice(0, 4),
        [reports],
    );

    const pendingCount = useMemo(() =>
        reports.filter(r => PENDING_STATUSES.includes(r.status)).length,
        [reports],
    );

    return (
        <DashboardCardSection
            header={{
                title: "Fila de aprovação",
                subtitle: pendingCount > 0 ? `${pendingCount} aguardando revisão` : "Nenhum pendente",
                actionSlot: pendingCount > 0 ? (
                    <ButtonLink
                        to={CompleteAdminPaths.MANAGE_REPORTS}
                        variant="outline"
                        scheme="admin"
                        size="sm"
                    >
                        Ver todos <MdArrowOutward />
                    </ButtonLink>
                ) : undefined,
            }}
        >
            {pending.length === 0 ? (
                <EmptyStateFallback
                    icon={<LuInbox />}
                    size="small"
                    title="Fila vazia"
                    description="Não há relatórios aguardando aprovação."
                />
            ) : (
                <div className={styles.queueList}>
                    {pending.map((report, i) => {
                        const fmt = report.format ?? "pdf";
                        const fmtCfg = FORMAT_CONFIG[fmt];
                        const FmtIcon = fmtCfg.icon;
                        return (
                            <motion.div
                                key={report.id}
                                className={styles.queueItem}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.055, duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <div className={styles.itemLeft}>
                                    <div
                                        className={styles.fmtIcon}
                                        style={{ background: fmtCfg.bg, color: fmtCfg.color, borderColor: fmtCfg.border }}
                                    >
                                        <FmtIcon size={15} />
                                    </div>
                                    <span
                                        className={styles.fmtLabel}
                                        style={{ color: fmtCfg.color, background: fmtCfg.bg, borderColor: fmtCfg.border }}
                                    >
                                        {fmtCfg.label}
                                    </span>
                                </div>

                                <div className={styles.itemBody}>
                                    <span className={styles.itemTitle}>{report.title}</span>
                                    <div className={styles.itemMeta}>
                                        {report.createdBy && (
                                            <span className={styles.metaChip}>
                                                <LuUser size={10} />
                                                {report.createdBy}
                                            </span>
                                        )}
                                        {report.createdAt && (
                                            <span className={styles.metaChip}>
                                                <LuCalendar size={10} />
                                                {formatDate(report.createdAt)}
                                            </span>
                                        )}
                                        {report.fileSizeKb != null && (
                                            <span className={styles.metaSize}>{formatFileSize(report.fileSizeKb)}</span>
                                        )}
                                    </div>
                                    <span className={styles.itemTime}>{relativeTime(report.createdAt)}</span>
                                </div>

                                <div className={styles.actions}>
                                    <button
                                        className={clsx(styles.actionBtn, styles.approveBtn)}
                                        onClick={() => onApprove?.(report.id)}
                                        title="Aprovar relatório"
                                    >
                                        <LuCheck size={13} />
                                        <span>Aprovar</span>
                                    </button>
                                    <button
                                        className={clsx(styles.actionBtn, styles.rejectBtn)}
                                        onClick={() => onReject?.(report.id)}
                                        title="Rejeitar relatório"
                                    >
                                        <LuX size={13} />
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </DashboardCardSection>
    );
};

export default ReportsPendingQueueSection;