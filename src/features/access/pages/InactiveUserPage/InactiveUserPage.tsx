import styles from "./InactiveUserPage.module.scss";
import InactiveUserHeader from "./components/InactiveUserHeader";
import InactiveUserBanner from "./components/InactiveUserBanner";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useReactivationRequestHandler } from "./hooks/useReactivationRequestHandler";
import SignOutMessage from "../../components/SignOutMessage";
import ReactivationRequestedState from "./components/ReactvationRequestedState";
import ReactivationRequestForm from "./components/ReactivationRequestForm";

const InactiveUserPage = () => {
  const { user } = useUser();
  const { requestLoading, requestStatus, handleSendReactivationRequest } =
    useReactivationRequestHandler();

  const hasSent = requestStatus === "sent" || requestStatus === "pending";

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <InactiveUserHeader />

        <div className={styles.card}>
          {hasSent ? (
            <>
              <ReactivationRequestedState />
              <div className={styles.buttonGroup}>
                <ButtonLink to={MainPaths.ROOT} scheme="primary" variant="glass">
                  Voltar ao Início
                </ButtonLink>
              </div>
              <SignOutMessage />
            </>
          ) : (
            <>
              <InactiveUserBanner />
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

export default InactiveUserPage;