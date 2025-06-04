import ExplanationBlock from "@/shared-components/explanation/ExplanationBlock/index";
import LogoApp from "@/shared-components/logo/BaseLogoApp/index";
import DefaultButton from "@/shared-components/toggle/button/DefaultButton/index";
import "./styles.css";
import { useAuthNavigation } from "@/hooks/navigation/nav-types/useAuthNavigation";

const AccountVerifiedLayout = () => {

    const { navigateToSignIn } = useAuthNavigation();

    return (
        <div className={"auth-container custom-success-background"}>
            <div className={"account-verified-wrapper"}>
                <div className={"default-card"}>
                    <LogoApp
                        showLabel={false}
                        type={"default"}
                        isLink={false}
                        variant={"custom-presentation"}
                    />
                    <div className={"account-verified-explanation-container"}>
                        <ExplanationBlock
                            title={"Conta Verificada!"}
                            subTitle={"Sua conta foi verificada com sucesso. Agora você já pode acessar sua conta."}
                        />
                    </div>

                    <div className={"account-verified-button-container"}>
                        <DefaultButton
                            onClick={navigateToSignIn}
                            textLabel={"OK"}
                        />
                    </div>
                </div>
            </div>

        </div>
    );
}

export default AccountVerifiedLayout;