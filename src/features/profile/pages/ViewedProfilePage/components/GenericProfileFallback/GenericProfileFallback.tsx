import React from "react";
import clsx from "clsx";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import MainPaths from "@/shared/constants/paths/mainPaths";
import styles from "./GenericProfileFallback.module.scss";
import { LuCircleAlert, LuRefreshCw, LuTerminal } from "react-icons/lu";

interface GenericProfileFallbackProps {
  message?: string | null;
  className?: string;
}

const GenericProfileFallback: React.FC<GenericProfileFallbackProps> = ({
  message,
  className,
}) => {
  return (
    <div
      className={clsx(styles.wrapper, className)}
      role="alert"
      aria-label="Erro ao carregar perfil"
    >
      <div className={styles.card}>
        <div className={styles.iconBox} aria-hidden>
          <LuCircleAlert size={36} color="#b91c1c" />
        </div>

        <div className={styles.body}>
          <div className={styles.infoError}>
            <h2 className={styles.title}>Algo deu errado</h2>
            <p className={styles.description}>
              Não foi possível carregar este perfil. Tente novamente em
              instantes.
            </p>
          </div>

          {message && (
            <div className={styles.errorDetail} aria-label="Detalhe do erro">
              <LuTerminal size={13} color="#9ca3af" />
              <code className={styles.errorCode}>{message}</code>
            </div>
          )}

          <div className={styles.actions}>
            <button
              className={styles.retryButton}
              onClick={() => window.location.reload()}
              type="button"
            >
              <LuRefreshCw size={15} color="currentColor" />
              Tentar novamente
            </button>
            <ButtonLink
              to={MainPaths.COLLABORATORS}
              variant="outline"
              scheme={"neutral"}
            >
              Voltar à busca
            </ButtonLink>
          </div>

          <small className={styles.hint}>
            Se o problema persistir, entre em contato com o suporte ou tente
            acessar novamente mais tarde.
          </small>
        </div>
      </div>
    </div>
  );
};

export default GenericProfileFallback;
