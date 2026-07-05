import styles from "./ReactivationRequestPage.module.scss";
import ReactivationRequestHeader from "./components/ReactivationRequestHeader";
import ReactivationRequestBanner from "./components/ReactivationRequestBanner";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useReactivationRequestHandler } from "./hooks/useReactivationRequestHandler";
import SignOutMessage from "../../components/SignOutMessage";
import ReactivationRequestForm from "./components/ReactivationRequestForm";
import ReactivationEmailSentState from "./components/ReactivationLinkSentState";

const ReactivationRequestPage = () => {
  const { user } = useUser();
  const { requestLoading, requestStatus, handleSendReactivationRequest } =
    useReactivationRequestHandler();

  const hasSent = requestStatus === "sent" || requestStatus === "pending";

  return (
    <div className={styles.container}>
      <ReactivationRequestHeader />
      <div className={styles.wrapper}>
        <div className={styles.card}>
          {hasSent ? (
            <>
              <ReactivationEmailSentState />
              <div className={styles.buttonGroup}>
                <ButtonLink
                  to={MainPaths.ROOT}
                  scheme="primary"
                  variant="glass"
                >
                  Voltar ao Início
                </ButtonLink>
              </div>
              <SignOutMessage />
            </>
          ) : (
            <>
              <ReactivationRequestBanner />
              <div className={styles.divider} />
              <ReactivationRequestForm
                onSubmit={handleSendReactivationRequest}
                isLoading={requestLoading.loading}
                userEmail={user?.email}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReactivationRequestPage;
