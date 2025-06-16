import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { ExplanationBlock } from "@/shared/components/explanation/ExplanationBlock";
import { BaseButton } from "@/shared/components/toggle/button/BaseButton";

import styles from "./AccountVerifiedLayout.module.scss";

const AccountVerifiedLayout = () => {
  const { navigateToSignIn } = useAuthNavigation();

  return (
    <div className={`${styles.container} custom-success-background`}>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <BaseLogoApp
            showLabel={false}
            type="default"
            isLink={false}
            variant="custom-presentation"
          />

          <div className={styles.explanationContainer}>
            <ExplanationBlock
              title="Conta Verificada!"
              subTitle="Sua conta foi verificada com sucesso. Agora você já pode acessar sua conta."
            />
          </div>

          <div className={styles.buttonContainer}>
            <BaseButton onClick={navigateToSignIn} textLabel="OK" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountVerifiedLayout;
