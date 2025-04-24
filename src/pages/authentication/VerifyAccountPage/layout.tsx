import { PuffLoader } from "react-spinners";
import { useLoading } from "@/hooks/loading/useLoading";
import "./styles.css";
import LogoApp from "@/shared-components/logo/LogoApp/index";

const VerifyAccountLayout = () => {

    const verifyAccountLoading = useLoading(false);
    const customBackground = verifyAccountLoading.loading ?
        "custom-success-background" : "custom-error-background";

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
                                    {"Seu ticket de verificação de conta expirou. Insira seu e-mail abaixo para requisitar um novo ticket para verificar sua conta."}
                                </span>
                            </div>
                            <div >
                            </div>
                        </div>
                }

            </div>

        </div>
    );
}

export default VerifyAccountLayout;