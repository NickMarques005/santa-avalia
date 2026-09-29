import React from "react";
import { LuCheck, LuCircleAlert, LuDownload, LuLibrary, LuRotateCcw } from "react-icons/lu";
import styles from "./ReportGenerationResult.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { requestToastService } from "@/resources/toast/requestToastService";
import useGetReportStatus from "@/features/reports/services/useGetReportStatus.api";
import useDownloadReport from "@/features/reports/services/useDownloadReport.api";
import { useReportSocketStatus } from "@/features/reports/hooks/useReportSocketStatus";
import type { ReportFormatType, ReportStatus } from "@/features/reports/types/report.types";

interface ReportGenerationResultProps {
  reportId: string;
  format: ReportFormatType;
  onBack: () => void;
  onClose: () => void;
}

const POLLING_INTERVAL_MS = 2500;
const isInFlight = (status?: ReportStatus) =>
  status === undefined || status === "requested" || status === "generating";

// Depois do POST /reports/generate (RDN §8 passos 6–9): acompanha o job pelo
// socket (com polling de fallback) e libera o download quando ficar pronto.
// O arquivo efêmero só é obtido por aqui — por isso o painel não fecha sozinho.
const ReportGenerationResult: React.FC<ReportGenerationResultProps> = ({
  reportId,
  format,
  onBack,
  onClose,
}) => {
  const { navigateTo } = useNavigationHelper();

  useReportSocketStatus(reportId);
  const statusQuery = useGetReportStatus(reportId, {
    // Sem dado + erro (403/404/rede fora do ar) não adianta insistir: para o
    // polling e deixa o usuário decidir por "Tentar novamente".
    refetchInterval: (query) =>
      query.state.status === "error" && !query.state.data
        ? false
        : isInFlight(query.state.data?.data?.status)
          ? POLLING_INTERVAL_MS
          : false,
  });

  const report = statusQuery.data?.data;
  const status = report?.status;

  const { mutate: download, isPending: isDownloading } = useDownloadReport({
    onSuccess: (response) => {
      const downloadUrl = response.data?.downloadUrl;
      if (!downloadUrl) {
        requestToastService.error("Link de download indisponível. Tente novamente.");
        return;
      }
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    },
    onError: (error) => {
      requestToastService.error(error.message || "Não foi possível baixar o relatório.");
    },
  });

  const handleOpenLibrary = () => {
    navigateTo(CompleteDesktopPaths.LIBRARY_REPORTS);
    onClose();
  };

  // Sem isto, `status === undefined` (query falhou e nunca houve dado) cairia
  // em `isInFlight` e o spinner giraria pra sempre.
  if (statusQuery.isError && !report) {
    return (
      <div className={styles.wrapper} role="alert">
        <span className={styles.iconError}>
          <LuCircleAlert size={30} />
        </span>
        <h3 className={styles.title}>Não foi possível acompanhar o relatório</h3>
        <p className={styles.text}>
          {statusQuery.error?.message ||
            "Perdemos a conexão com o servidor. O relatório pode ter sido gerado — tente novamente."}
        </p>
        <div className={styles.actions}>
          <Button
            scheme="primary"
            variant="filled"
            leftIcon={LuRotateCcw}
            loading={statusQuery.isFetching}
            onClick={() => statusQuery.refetch()}
          >
            Tentar novamente
          </Button>
          <Button scheme="neutral" variant="ghost" onClick={onBack}>
            Voltar ao formulário
          </Button>
        </div>
      </div>
    );
  }

  if (isInFlight(status)) {
    return (
      <div className={styles.wrapper} role="status" aria-live="polite">
        <BaseLoader size={44} color="#e03030" />
        <h3 className={styles.title}>Gerando seu relatório…</h3>
        <p className={styles.text}>
          Isso costuma levar alguns instantes. Mantenha esta janela aberta — é aqui que o
          arquivo fica disponível para download.
        </p>
      </div>
    );
  }

  if (status === "failed" || status === "expired") {
    return (
      <div className={styles.wrapper} role="alert">
        <span className={styles.iconError}>
          <LuCircleAlert size={30} />
        </span>
        <h3 className={styles.title}>
          {status === "expired" ? "O link deste relatório expirou" : "Não foi possível gerar o relatório"}
        </h3>
        <p className={styles.text}>
          {status === "failed" && report?.errorMessage
            ? report.errorMessage
            : "Volte ao formulário e gere o relatório novamente."}
        </p>
        <div className={styles.actions}>
          <Button scheme="primary" variant="filled" leftIcon={LuRotateCcw} onClick={onBack}>
            Voltar ao formulário
          </Button>
          <Button scheme="neutral" variant="ghost" onClick={onClose}>
            Fechar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.iconSuccess}>
        <LuCheck size={30} strokeWidth={2.5} />
      </span>
      <h3 className={styles.title}>Relatório pronto</h3>
      <p className={styles.text}>
        {status === "persisted"
          ? "Ele também ficou salvo na biblioteca de relatórios."
          : "O link de download fica disponível por 1 hora."}
      </p>
      <div className={styles.actions}>
        <Button
          scheme="primary"
          variant="filled"
          leftIcon={LuDownload}
          loading={isDownloading}
          onClick={() => download(reportId)}
        >
          Baixar {format.toUpperCase()}
        </Button>
        {status === "persisted" && (
          <Button scheme="neutral" variant="outline" leftIcon={LuLibrary} onClick={handleOpenLibrary}>
            Ver na biblioteca
          </Button>
        )}
        <Button scheme="neutral" variant="ghost" onClick={onBack}>
          Gerar outro
        </Button>
      </div>
    </div>
  );
};

export default ReportGenerationResult;
