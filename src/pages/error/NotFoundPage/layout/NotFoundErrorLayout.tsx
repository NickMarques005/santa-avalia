import { BaseLogoApp } from "@/shared-components/logo/BaseLogoApp";
import { ExplanationBlock } from "@/shared-components/explanation/ExplanationBlock";
import { BaseButton } from "@/shared-components/toggle/button/DefaultButton";
import * as Styled from "./NotFoundErrorLayout.styled";
import { useNavigate } from "react-router-dom";

const NotFoundErrorLayout = () => {
    const navigate = useNavigate();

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
                            title={"Página não encontrada"}
                            subTitle={"(404) A página que você tentou acessar não existe."}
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

export default NotFoundErrorLayout;
