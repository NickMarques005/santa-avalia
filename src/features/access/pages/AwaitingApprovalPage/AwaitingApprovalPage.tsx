import styles from "./AwaitingApprovalPage.module.scss";
import AwaitingApprovalHeader from "./components/AwaitingApprovalHeader";
import AwaitingApprovalBanner from "./components/AwaitingApprovalBanner";
import AccountValidationRequestForm from "./components/AccountValidationRequestForm";
import ApprovalRequestedState from "./components/ApprovalRequestedState";
import ApprovalRequestAlreadySentState from "../../components/ApprovalRequestAlreadySentState";
import SignOutMessage from "../../components/SignOutMessage";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { useApprovalRequestHandler } from "@/features/access/hooks/useApprovalRequestHandler";

const AwaitingApprovalPage = () => {
  const { submitStatus, isLoading, handleSendApprovalRequest } =
    useApprovalRequestHandler();

  const showForm = submitStatus === "idle";
  const showSent = submitStatus === "sent";
  const showAlreadySent = submitStatus === "already_sent";

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <AwaitingApprovalHeader />

        <div className={styles.card}>
          {showForm && (
            <>
              <AwaitingApprovalBanner />
              <div className={styles.divider} />
              <AccountValidationRequestForm
                onSubmit={handleSendApprovalRequest}
                isLoading={isLoading}
                showSignOut
              />
            </>
          )}

          {showSent && (
            <>
              <ApprovalRequestedState />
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
          )}

          {showAlreadySent && (
            <>
              <ApprovalRequestAlreadySentState size="lg" />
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
          )}
        </div>
      </div>
    </div>
  );
};

export default AwaitingApprovalPage;
