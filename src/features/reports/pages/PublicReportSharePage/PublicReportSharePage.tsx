import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { LuCheck, LuCircleAlert, LuDownload } from "react-icons/lu";
import styles from "./PublicReportSharePage.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import useResolvePublicReportShare from "@/features/reports/services/useResolvePublicReportShare.api";

// Destino do magic link `/relatorio/:token` (RDN Relatórios §10): resolve o
// token numa signed URL e dispara o download. Falha sempre com a mesma mensagem
// genérica — o backend nunca revela se o token existiu, expirou ou foi revogado.
const PublicReportSharePage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const { data, isError, isLoading } = useResolvePublicReportShare(token);
  const downloadUrl = data?.data?.downloadUrl;

  useEffect(() => {
    if (downloadUrl) window.location.assign(downloadUrl);
  }, [downloadUrl]);

  if (isLoading) {
    return (
      <div className={styles.wrapper} role="status" aria-live="polite">
        <BaseLoader size={44} color="#e03030" />
        <h1 className={styles.title}>Preparando seu relatório…</h1>
        <p className={styles.text}>O download começa automaticamente em instantes.</p>
      </div>
    );
  }

  if (isError || !downloadUrl) {
    return (
      <div className={styles.wrapper} role="alert">
        <span className={styles.iconError}>
          <LuCircleAlert size={30} />
        </span>
        <h1 className={styles.title}>Link indisponível</h1>
        <p className={styles.text}>
          Este link é inválido, expirou ou foi desativado. Peça um novo link a quem o compartilhou.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.iconSuccess}>
        <LuCheck size={30} strokeWidth={2.5} />
      </span>
      <h1 className={styles.title}>Download iniciado</h1>
      <p className={styles.text}>Se o arquivo não baixar sozinho, use o botão abaixo.</p>
      <Button scheme="primary" variant="filled" leftIcon={LuDownload} onClick={() => window.location.assign(downloadUrl)}>
        Baixar relatório
      </Button>
    </div>
  );
};

export default PublicReportSharePage;
