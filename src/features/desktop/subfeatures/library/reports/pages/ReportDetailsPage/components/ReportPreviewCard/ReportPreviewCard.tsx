import React from "react";
import { LuEye, LuFileSearch } from "react-icons/lu";
import styles from "./ReportPreviewCard.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import ReportContentPreview from "@/features/reports/components/ReportContentPreview";
import { REPORT_FORMAT_CONFIG } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/constants/reportFormat.config";
import { canDownloadReport } from "@/features/reports/hooks/useReportActions";
import type { ReportItem } from "@/shared/types/report/report.types";
import type { ReportContent } from "@/features/reports/types/reportContent.types";

interface ReportPreviewCardProps {
  report: ReportItem;
  content: ReportContent | null | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

const EmptyPreview: React.FC<{ title: string; description: string; onRetry?: () => void }> = ({ title, description, onRetry }) => (
  <EmptyStateFallback
    icon={<LuFileSearch />}
    title={title}
    description={description}
    size="small"
    variant="minimal"
    cta={
      onRetry ? (
        <Button scheme="primary" variant="outline" onClick={onRetry}>
          Tentar novamente
        </Button>
      ) : undefined
    }
  />
);

// A prévia é o conteúdo REAL guardado na geração (o mesmo que os renderizadores formataram no arquivo).
const ReportPreviewCard: React.FC<ReportPreviewCardProps> = ({ report, content, isLoading, isError, onRetry }) => {
  const formatLabel = REPORT_FORMAT_CONFIG[report.format].label;

  const renderBody = () => {
    if (!canDownloadReport(report)) {
      const description =
        report.status === "failed"
          ? "A geração falhou, então não há conteúdo para mostrar."
          : report.status === "expired"
            ? "O arquivo deste relatório expirou e foi removido."
            : "A prévia aparece assim que o relatório terminar de ser gerado.";
      return <EmptyPreview title="Prévia indisponível" description={description} />;
    }
    if (isLoading) {
      return (
        <div className={styles.loading} role="status" aria-live="polite">
          <BaseLoader size={32} color="#999" />
        </div>
      );
    }
    if (isError) {
      return <EmptyPreview title="Não foi possível carregar a prévia." description="Tente novamente em instantes." onRetry={onRetry} />;
    }
    if (!content) {
      return (
        <EmptyPreview
          title="Prévia indisponível para este relatório"
          description={`Ele foi gerado antes da prévia existir. Baixe o arquivo ${formatLabel} para ver o conteúdo.`}
        />
      );
    }
    return <ReportContentPreview content={content} format={report.format} />;
  };

  return (
    <PageSectionCard
      title="Prévia do relatório"
      description={`Conteúdo do arquivo ${formatLabel}, como foi gerado.`}
      icon={LuEye}
      hasDivider={false}
    >
      {renderBody()}
    </PageSectionCard>
  );
};

export default ReportPreviewCard;
