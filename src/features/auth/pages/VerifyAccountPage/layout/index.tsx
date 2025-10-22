import { useVerifyAccountHandler } from "@/shared/hooks/auth/useVerifyAccountHandler";
import styles from "./VerifyAccountLayout.module.scss";
import BaseLoaderBox from "@/shared/components/loader/BaseLoaderBox";
import VerifyAccountHeader from "../components/VerifyAccountHeader";
import VerifyAccountTitle from "../components/VerifyAccountTitle/component";
import RequestVerificationForm from "../components/RequestVerificationForm";

const VerifyAccountLayout = () => {
  const { verifyAccountLoading } = useVerifyAccountHandler();

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {verifyAccountLoading.loading ? (
          <div className={styles.loadingContainer}>
            <BaseLoaderBox size={200} />
          </div>
        ) : (
          <>
            <VerifyAccountHeader />

            <div className={styles.card}>
              <VerifyAccountTitle />
              <div className={styles.divider} />
              <RequestVerificationForm />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyAccountLayout;