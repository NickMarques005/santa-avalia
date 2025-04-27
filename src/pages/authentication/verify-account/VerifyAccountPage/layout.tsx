import { PuffLoader } from "react-spinners";
import { useLoading } from "@/hooks/loading/useLoading";
import "./styles.css";
import LogoApp from "@/shared-components/logo/LogoApp/index";
import InputField from "@/shared-components/input/InputField/index";
import DefaultButton from "@/shared-components/toggle/button/DefaultButton/index";
import { useResendAccountVerification } from "@/hooks/auth/useResendAccountToken";
import FormInputField from "@/shared-components/input/FormInputField";

const VerifyAccountLayout = () => {

    const verifyAccountLoading = useLoading(false);
    const customBackground = verifyAccountLoading.loading ?
        "custom-success-background" : "custom-error-background";

    const { 
        emailToResend,
        handleEmailInputChange
    } = useResendAccountVerification();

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
                                        value={emailToResend}
                                        onChange={handleEmailInputChange()}
                                        placeholder={"Email ou nome do usuário"}
                                        variant={"custom-generic-input-rounded"}
                                    />
                                </div>
                                
                                <div className={"resend-email-buttons-container"}>
                                    <DefaultButton
                                        onClick={() => { console.log("Reenviar código") }}
                                        textLabel={"REENVIAR SOLICITAÇÃO"}
                                    />
                                    <DefaultButton
                                        onClick={() => { console.log("Voltar ao início") }}
                                        textLabel={"VOLTAR AO INÍCIO"}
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