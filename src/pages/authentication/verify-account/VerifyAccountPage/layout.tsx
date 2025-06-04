import { PuffLoader } from "react-spinners";
import "./styles.css";
import LogoApp from "@/shared-components/logo/BaseLogoApp/index";
import DefaultButton from "@/shared-components/toggle/button/DefaultButton/index";
import { useResendAccountVerification } from "@/hooks/auth/useResendAccountVerification";
import FormInputField from "@/shared-components/input/FormInputField";
import { useMainNavigation } from "@/hooks/navigation/nav-types/useMainNavigation";
import { useVerifyAccount } from "@/hooks/auth/useVerifyAccount";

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
        validateResendForm
    } = useResendAccountVerification();

    // background de verificação de conta
    const customBackground = verifyAccountLoading.loading ?
        "custom-success-background" : "custom-error-background";

    const isFormValid = validateResendForm();

    return (
        <div className={`auth-container ${customBackground}`}>
            <div className={"verify-account-wrapper"}>
                <div className={"verify-account-logo"}>
                    <LogoApp
                        isLink={false}
                        showLabel={false}
                        type={"outline-white"}
                    />
                </div>
                {
                    verifyAccountLoading.loading ?
                        <div className={"default-loading-container"}>
                            <PuffLoader
                                color={"#FFFFFF"}
                                loading={verifyAccountLoading.loading}
                                size={68}
                                aria-label={"ícone de carregamento"}
                                data-testid={"loader"}
                            />
                        </div>
                        :
                        <div className={"resend-verification-card"}>
                            <div className={"resend-email-title-container"}>
                                <h2 className={"resend-email-title"}>
                                    {"Seu link parece estar expirado ou inválido..."}
                                </h2>
                                <span className={"resend-email-subTitle"}>
                                    {"Seu ticket de verificação de conta expirou. Insira seu e-mail ou nome de seu usuário abaixo para requisitar um novo ticket para verificar sua conta."}
                                </span>
                            </div>
                            <div className={"resend-email-divider"} />
                            <div className={"resend-email-content-container"}>
                                <div className={"resend-email-input-field-container"}>
                                    <div className={"input-title"}>
                                        <span>{"Email ou nome do usuário"}</span>
                                    </div>
                                    <FormInputField
                                        value={resendAccountVerificationForm.resendEmail}
                                        onChange={handleResendAccountVerificationInputChange("resendEmail")}
                                        placeholder={"Email ou nome do usuário"}
                                        variant={"custom-generic-input-rounded"}
                                        disabled={resendAccountVerificationLoading.loading || isWaiting}
                                        errorMessage={resendAccountVerificationFormErrors.resendEmail}
                                        onBlur={() => {resendAccountVerificationInputFieldValidation("resendEmail")}}
                                    />
                                </div>
                                
                                <div className={"resend-email-buttons-container"}>
                                    <DefaultButton
                                        onClick={handleResendVerification}
                                        textLabel={isWaiting ? `${secondsLeft}s` : "REENVIAR SOLICITAÇÃO"}
                                        loading={resendAccountVerificationLoading.loading}
                                        disabled={resendAccountVerificationLoading.loading || isWaiting || !isFormValid}
                                    />
                                    <DefaultButton
                                        onClick={navigateToMainRoot}
                                        textLabel={"VOLTAR AO INÍCIO"}
                                        disabled={resendAccountVerificationLoading.loading}
                                    />
                                </div>
                            </div>
                        </div>
                }

            </div>

        </div>
    );
}

export default VerifyAccountLayout;