import { BaseLogoApp } from "@/shared-components/logo/BaseLogoApp";
import { ExplanationBlock } from "@/shared-components/explanation/ExplanationBlock";
import { BaseButton } from "@/shared-components/toggle/button/DefaultButton";
import * as Styled from "./GenericErrorLayout.styled";
import { useNavigate } from "react-router-dom";

const GenericErrorLayout = () => {
    const navigate = useNavigate();

    const error = {
        title: "Houve um erro",
        subTitle: "(400) Sua conta já foi verificada.",
    };

    return (
        <Styled.MainContainer>
            <Styled.Wrapper>
                <Styled.Card>
                    <BaseLogoApp
                        showLabel={false}
                        type={"default"}
                        isLink={false}
                        variant={"custom-presentation"}
                    />

                    <Styled.ExplanationContainer>
                        <ExplanationBlock
                            title={error.title}
                            subTitle={error.subTitle}
                        />
                    </Styled.ExplanationContainer>

                    <Styled.ButtonContainer>
                        <BaseButton
                            onClick={() => navigate("/")}
                            textLabel={"VOLTAR AO INÍCIO"}
                        />
                    </Styled.ButtonContainer>
                </Styled.Card>
            </Styled.Wrapper>
        </Styled.MainContainer>
    );
};

export default GenericErrorLayout;
