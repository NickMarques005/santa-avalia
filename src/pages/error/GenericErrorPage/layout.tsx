import ExplanationBlock from "@/shared-components/explanation/ExplanationBlock/index";
import LogoApp from "@/shared-components/logo/BaseLogoApp/index";
import DefaultButton from "@/shared-components/toggle/button/DefaultButton/index";
import "./styles.css";

const GenericErrorLayout = () => {

    const error = {
        title: "Houve um erro",
        subTitle: "(400) Sua conta já foi verificada."
    }

    return (
        <div className={"auth-container custom-error-background"}>
            <div className={"generic-error-wrapper"}>
                <div className={"error-card"}>
                    <LogoApp
                        showLabel={false}
                        type={"default"}
                        isLink={false}
                        variant={"custom-presentation"}
                    />
                    <div className={"generic-error-explanation-container"}>
                        <ExplanationBlock
                            title={error.title}
                            subTitle={error.subTitle}
                        />
                    </div>

                    <div className={"generic-error-button-container"}>
                        <DefaultButton
                            onClick={() => { console.log("OK") }}
                            textLabel={"VOLTAR AO INÍCIO"}
                        />
                    </div>
                </div>
            </div>

        </div>
    );
}

export default GenericErrorLayout;