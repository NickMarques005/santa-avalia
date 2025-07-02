import { useResendAccountVerification } from "@/shared/hooks/auth/useResendAccountVerification";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useVerifyAccount } from "@/shared/hooks/auth/useVerifyAccount";
import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import FormInputField from "@/shared/components/input/FormInputField";
import BaseButton from "@/shared/components/toggle/button/BaseButton";

import styles from "./VerifyAccountLayout.module.scss";
import BaseLoaderBox from "@/shared/components/loader/BaseLoaderBox";
import RequestErrorToast from "@/shared/components/toast/RequestErrorToast";

const VerifyAccountLayout = () => {
  const { navigateToMainRoot } = useMainNavigation();
  const { verifyAccountLoading } = useVerifyAccount();

  const {
    resendAccountVerificationForm,
    resendAccountVerificationFormErrors,
    handleResendAccountVerificationInputChange,
    handleResendVerification,
    isWaiting,
    secondsLeft,
    resendAccountVerificationLoading,
    resendAccountVerificationInputFieldValidation,
    validateResendForm,
  } = useResendAccountVerification();

  const isFormValid = validateResendForm();

  return (
    <div className={`${styles.container}`}>
      <div className={styles.wrapper}>
        <div className={styles.logoWrapper}>
          <BaseLogoApp navigateTo={navigateToMainRoot} showLabel={false} />
        </div>

        <div style={{ marginBottom: "2rem" }}>
          <RequestErrorToast
            toastId="preview-toast"
            message="Não foi possível validar o link de verificação."
            visible={true}
          />
        </div>

        {verifyAccountLoading.loading ? (
          <div className={styles.loadingContainer}>
            <BaseLoaderBox
              size={200} />
          </div>
        ) : (
          <div className={styles.card}>
            <div className={styles.titleContainer}>
              <h2 className={styles.title}>
                Seu link parece estar expirado ou inválido...
              </h2>
              <span className={styles.subTitle}>
                Seu ticket de verificação de conta expirou. Insira seu e-mail ou nome de seu usuário abaixo para requisitar um novo ticket para verificar sua conta.
              </span>
            </div>

            <div className={styles.divider} />

            <div className={styles.contentContainer}>
              <div className={styles.inputWrapper}>
                <span className={styles.inputLabel}>Email ou nome do usuário</span>
                <FormInputField
                  value={resendAccountVerificationForm.resendEmail}
                  onChange={handleResendAccountVerificationInputChange("resendEmail")}
                  placeholder="Email ou nome do usuário"
                  variant="custom-generic-input-rounded"
                  disabled={resendAccountVerificationLoading.loading || isWaiting}
                  errorMessage={resendAccountVerificationFormErrors.resendEmail}
                  onBlur={() => resendAccountVerificationInputFieldValidation("resendEmail")}
                />
              </div>

              <div className={styles.buttonGroup}>
                <BaseButton
                  onClick={handleResendVerification}
                  textLabel={isWaiting ? `${secondsLeft}s` : "REENVIAR SOLICITAÇÃO"}
                  loading={resendAccountVerificationLoading.loading}
                  disabled={
                    resendAccountVerificationLoading.loading ||
                    isWaiting ||
                    !isFormValid
                  }
                />
                <BaseButton
                  onClick={navigateToMainRoot}
                  textLabel="VOLTAR AO INÍCIO"
                  disabled={resendAccountVerificationLoading.loading}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyAccountLayout;
