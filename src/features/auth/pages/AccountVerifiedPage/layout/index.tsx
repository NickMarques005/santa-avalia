import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import styles from "./AccountVerifiedLayout.module.scss";

import AccountVerifiedHeader from "../components/AccountVerifiedHeader/component";
import AccountVerifiedTitle from "../components/AccountVerifiedTitle";
import AccountVerifiedAction from "../components/AccountVerifiedAction";
import AnimatedSeahorse from "@/shared/components/feedback/AnimatedSeahorse";

const AccountVerifiedLayout = () => {
  const { hardNavigateToSignIn } = useAuthAppNavigation();

  return (
    <div className={`${styles.container}`}>
      <div className={styles.wrapper}>
        <AccountVerifiedHeader />
        <div className={styles.card}>
          <AccountVerifiedTitle />
          <div className={styles.divider} />
          <AnimatedSeahorse size={150}/>
          <AccountVerifiedAction onClick={hardNavigateToSignIn} />
        </div>
      </div>
    </div>
  );
};

export default AccountVerifiedLayout;