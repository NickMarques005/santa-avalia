import React, { useMemo } from "react";
import type { IconType } from "react-icons";
import { LuBan, LuDownload, LuFileText, LuHistory, LuLink } from "react-icons/lu";
import styles from "./ReportActivityCard.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import { formatScheduledDateTime } from "@/shared/utils/date/formatDate";
import type { ReportShareItem } from "@/features/reports/services/useListReportShares.api";
import type { ReportItem } from "@/features/reports/types/report.types";

interface ActivityEntry {
  id: string;
  icon: IconType;
  title: string;
  detail?: string;
  at: string;
}

// Só o que o backend registra de verdade: geração, último download e os links (criação/revogação). Não há log de
// cada download — por isso aparece só o mais recente.
function buildActivity(report: ReportItem, shares: ReportShareItem[] | undefined): ActivityEntry[] {
  const entries: ActivityEntry[] = [];

  if (report.createdAt) {
    entries.push({
      id: "created",
      icon: LuFileText,
      title: "Relatório gerado",
      detail: report.createdByName ? `por ${report.createdByName}` : undefined,
      at: report.createdAt,
    });
  }
  if (report.lastDownloadedAt) {
    entries.push({ id: "download", icon: LuDownload, title: "Último download", at: report.lastDownloadedAt });
  }
  for (const share of shares ?? []) {
    if (share.createdAt) entries.push({ id: `share-${share.id}`, icon: LuLink, title: "Link de compartilhamento criado", at: share.createdAt });
    if (share.revokedAt) entries.push({ id: `revoke-${share.id}`, icon: LuBan, title: "Link revogado", at: share.revokedAt });
  }

  return entries.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
}

interface ReportActivityCardProps {
  report: ReportItem;
  shares: ReportShareItem[] | undefined;
}

const ReportActivityCard: React.FC<ReportActivityCardProps> = ({ report, shares }) => {
  const entries = useMemo(() => buildActivity(report, shares), [report, shares]);

  return (
    <PageSectionCard title="Atividade" icon={LuHistory} hasDivider={false}>
      {entries.length === 0 ? (
        <p className={styles.empty}>Nenhuma atividade registrada.</p>
      ) : (
        <ol className={styles.list}>
          {entries.map(({ id, icon: Icon, title, detail, at }) => (
            <li key={id} className={styles.item}>
              <span className={styles.icon}>
                <Icon size={15} aria-hidden />
              </span>
              <div className={styles.text}>
                <span className={styles.title}>{title}</span>
                <span className={styles.meta}>{[detail, formatScheduledDateTime(at)].filter(Boolean).join(" · ")}</span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </PageSectionCard>
  );
};

export default ReportActivityCard;
