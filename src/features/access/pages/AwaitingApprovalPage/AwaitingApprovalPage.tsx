import styles from "./AwaitingApprovalPage.module.scss";
import AwaitingApprovalHeader from "./components/AwaitingApprovalHeader";
import AwaitingApprovalBanner from "./components/AwaitingApprovalBanner";
import ApprovalRequestForm from "./components/ApprovalRequestForm";
import ApprovalRequestedState from "./components/ApprovalRequestedState";
import SignOutMessage from "../../components/SignOutMessage";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { useApprovalRequestHandler } from "@/features/access/hooks/useApprovalRequestHandler";
import { useUser } from "@/app/contexts/global/user/UserContext";

const AwaitingApprovalPage = () => {
  const { user } = useUser();
  const { requestLoading, requestStatus, handleSendApprovalRequest } =
    useApprovalRequestHandler();

  const hasSent = requestStatus === "sent" || requestStatus === "pending";

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <AwaitingApprovalHeader />

        <div className={styles.card}>
          {hasSent ? (
            <>
              <ApprovalRequestedState />
              <div className={styles.buttonGroup}>
                <ButtonLink to={MainPaths.ROOT} scheme="primary" variant="glass">
                  Voltar ao Início
                </ButtonLink>
              </div>
              <SignOutMessage />
            </>
          ) : (
            <>
              <AwaitingApprovalBanner />
              <div className={styles.divider} />
              <ApprovalRequestForm
                onSubmit={handleSendApprovalRequest}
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

export default AwaitingApprovalPage;