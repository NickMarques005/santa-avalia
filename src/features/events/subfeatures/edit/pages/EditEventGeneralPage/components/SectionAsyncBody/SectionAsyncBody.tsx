import React from "react";
import { LuRefreshCw, LuTriangleAlert } from "react-icons/lu";
import styles from "./SectionAsyncBody.module.scss";
import { SectionAsyncBodyProps } from "./types";
import Button from "@/shared/components/controls/toggle/button/Button";

// Corpo de seção com os três estados de uma query: esqueleto, erro (com retry) e conteúdo.
// Esqueleto e erro ocupam a altura toda do card (flex: 1) — a seção não encolhe nem "pula"
// quando os dados chegam.
const SectionAsyncBody: React.FC<SectionAsyncBodyProps> = ({
  state,
  skeleton,
  children,
}) => {
  if (state?.isLoading) {
    return (
      <div className={styles.fill} aria-busy="true">
        {skeleton}
      </div>
    );
  }

  if (state?.isError) {
    return (
      <div className={styles.error} role="alert">
        <LuTriangleAlert size={28} className={styles.errorIcon} aria-hidden="true" />
        <p className={styles.errorText}>Não foi possível carregar estes dados.</p>
        <Button
          variant="outline"
          scheme="neutral"
          size="sm"
          radius="rounded"
          leftIcon={LuRefreshCw}
          onClick={state.onRetry}
        >
          Tentar novamente
        </Button>
      </div>
    );
  }

  return <>{children}</>;
};

export default SectionAsyncBody;
