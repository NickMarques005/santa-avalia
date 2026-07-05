import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import styles from "./ReactivationConfirmPage.module.scss";
import ReactivationConfirmForm from "./components/ReactivationConfirmForm";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import MainPaths from "@/shared/constants/paths/mainPaths";
import AccessPaths from "@/shared/constants/paths/accessPaths";
import { useReactivationConfirmHandler } from "./hooks/useReactvationConfirmHandler";
import ReactivationRequestedState from "./components/ReactivationRequestedState";
import ReactivationRequestHeader from "../ReactivationRequestPage/components/ReactivationRequestHeader";

const ReactivationConfirmPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token") ?? "";

  // Token ausente na URL — redireciona para a etapa 1
  useEffect(() => {
    if (!token) navigate(AccessPaths.REACTIVATION_REQUEST, { replace: true });
  }, [token, navigate]);

  const { isLoading, confirmStatus, handleConfirm } =
    useReactivationConfirmHandler(token);

  const hasSent = confirmStatus === "sent";
  const hasError =
    confirmStatus === "expired" ||
    confirmStatus === "used" ||
    confirmStatus === "invalid";

  return (
    <div className={styles.container}>
      <ReactivationRequestHeader />
      <div className={styles.wrapper}>

        <div className={styles.card}>
          {hasSent ? (
            <>
              <ReactivationRequestedState />
              <div className={styles.buttonGroup}>
                <ButtonLink
                  to={MainPaths.ROOT}
                  scheme="primary"
                  variant="glass"
                >
                  Voltar ao Início
                </ButtonLink>
              </div>
            </>
          ) : hasError ? (
            <div className={styles.errorState}>
              <p className={styles.errorTitle}>Link inválido ou expirado</p>
              <p className={styles.errorDescription}>
                {confirmStatus === "expired"
                  ? "Este link expirou. Solicite um novo link de reativação."
                  : confirmStatus === "used"
                    ? "Este link já foi utilizado."
                    : "Link inválido. Verifique o email e tente novamente."}
              </p>
              <ButtonLink
                to={AccessPaths.REACTIVATION_REQUEST}
                scheme="primary"
                variant="filled"
              >
                Solicitar novo link
              </ButtonLink>
            </div>
          ) : (
            <ReactivationConfirmForm
              onSubmit={handleConfirm}
              isLoading={isLoading}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ReactivationConfirmPage;
