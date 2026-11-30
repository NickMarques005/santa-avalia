import React from "react";
import { LuCircleCheck, LuFileText } from "react-icons/lu";
import styles from "./ReportInfoCard.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import { formatScheduledDateTime } from "@/shared/utils/date/formatDate";
import { useReportTypeDefinition } from "@/features/reports/services/useReportCatalog.api";
import { getReportOriginInfo, reportContextOf } from "@/features/reports/constants/reportContext.constants";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { REPORT_TYPE_MANDATORY_CONTENT } from "@/features/reports/constants/reportTypeVisuals";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import { getReportSubject } from "@/features/reports/helpers/getReportSubject";
import { REPORT_FORMAT_CONFIG } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/constants/reportFormat.config";
import { REPORT_ORIGIN_BADGE } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/constants/reportOrigin.config";
import { getReportOrigin } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/helpers/getReportOrigin.helper";
import type { ReportItem } from "@/shared/types/report/report.types";

const EMPTY = "—";

const formatDateTime = (iso?: string | null) => (iso ? formatScheduledDateTime(iso) : EMPTY);

interface ReportInfoCardProps {
  report: ReportItem;
}

const ReportInfoCard: React.FC<ReportInfoCardProps> = ({ report }) => {
  const subject = getReportSubject(report);
  const originInfo = getReportOriginInfo(report);
  const definition = useReportTypeDefinition(reportContextOf(report), report.type);
  const origin = REPORT_ORIGIN_BADGE[getReportOrigin(report)];

  const details: { label: string; value: string }[] = [
    { label: "Tipo", value: TYPE_CONFIG[report.type].label },
    { label: "Formato", value: REPORT_FORMAT_CONFIG[report.format].label },
    { label: originInfo.label, value: originInfo.name ?? EMPTY },
    ...(subject ? [{ label: report.type === "project" || report.type === "evaluation" ? "Assunto" : "Disciplina", value: subject.label }] : []),
    { label: "Origem", value: origin.label },
    { label: "Criado por", value: report.createdByName ?? EMPTY },
    { label: "Criado em", value: formatDateTime(report.createdAt) },
    { label: "Último download", value: formatDateTime(report.lastDownloadedAt) },
    { label: "Tamanho", value: formatReportFileSize(report.fileSizeKb) },
  ];

  // Peças opcionais escolhidas na geração (com o parâmetro, ex.: "Top 5") — o conteúdo mandatório do tipo vem sempre.
  const catalog = definition?.blocks ?? [];
  const contentItems = [
    REPORT_TYPE_MANDATORY_CONTENT[report.type],
    ...(report.blocks ?? []).map((id) => {
      const label = catalog.find((block) => block.id === id)?.label ?? id;
      const param = report.blockParams?.[id];
      return param !== undefined ? `${label} (${param})` : label;
    }),
  ];

  return (
    <PageSectionCard title="Detalhes" icon={LuFileText} hasDivider={false}>
      <dl className={styles.details}>
        {details.map(({ label, value }) => (
          <div key={label} className={styles.row}>
            <dt>{label}</dt>
            <dd title={value}>{value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.content}>
        <h4 className={styles.contentTitle}>Conteúdo</h4>
        <ul className={styles.contentList}>
          {contentItems.map((item) => (
            <li key={item}>
              <LuCircleCheck size={16} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </PageSectionCard>
  );
};

export default ReportInfoCard;
