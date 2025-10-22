import FormInputField from "@/shared/components/input/FormInputField";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import styles from "./RequestVerificationForm.module.scss";
import { useResendAccountVerificationHandler } from "@/shared/hooks/auth/useResendAccountVerificationHandler";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useResendVerificationForm } from "../../hooks/useResendVerificationForm";

const RequestVerificationForm = () => {
    const resendLogic = useResendAccountVerificationHandler();
    const formHandler = useResendVerificationForm({ resendAccountVerification: resendLogic.handleResendVerification });

    const { navigateToMainRoot } = useMainNavigation();
    const isFormValid = formHandler.validateFormFields();

    const isLoading = resendLogic.resendLoading.loading || resendLogic.isWaiting;

    return (
        <form className={styles.contentContainer} onSubmit={formHandler.handleFormSubmit}>
            <div className={styles.inputWrapper}>
                <span className={styles.inputLabel}>Email ou nome do usuário</span>
                <FormInputField
                    value={formHandler.form.resendEmail}
                    onChange={formHandler.handleInputChange("resendEmail")}
                    placeholder="Email ou nome do usuário"
                    variant="custom-generic-input-rounded"
                    disabled={isLoading}
                    errorMessage={formHandler.errors.resendEmail}
                    onBlur={() => formHandler.validateSingleField("resendEmail")}
                />
            </div>
            <div className={styles.buttonGroup}>
                <BaseButton
                    type="submit"
                    textLabel={resendLogic.isWaiting ? `${resendLogic.secondsLeft}s` : "REENVIAR SOLICITAÇÃO"}
                    loading={resendLogic.resendLoading.loading}
                    disabled={isLoading || !isFormValid}
                />
                <BaseButton
                    type="button"
                    onClick={navigateToMainRoot}
                    textLabel="VOLTAR AO INÍCIO"
                    disabled={resendLogic.resendLoading.loading}
                />
            </div>
        </form>
    );
};

export default RequestVerificationForm;