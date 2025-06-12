import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { ExplanationBlock } from "@/shared/components/explanation/ExplanationBlock";
import { BaseButton } from "@/shared/components/toggle/button/DefaultButton";

import * as Styled from "./layout.styled";

const AccountVerifiedLayout = () => {
  const { navigateToSignIn } = useAuthNavigation();

  return (
    <Styled.Container className="custom-success-background">
      <Styled.Wrapper>
        <Styled.Card>
          <BaseLogoApp
            showLabel={false}
            type="default"
            isLink={false}
            variant="custom-presentation"
          />

          <Styled.ExplanationContainer>
            <ExplanationBlock
              title="Conta Verificada!"
              subTitle="Sua conta foi verificada com sucesso. Agora você já pode acessar sua conta."
            />
          </Styled.ExplanationContainer>

          <Styled.ButtonContainer>
            <BaseButton onClick={navigateToSignIn} textLabel="OK" />
          </Styled.ButtonContainer>
        </Styled.Card>
      </Styled.Wrapper>
    </Styled.Container>
  );
};

export default AccountVerifiedLayout;
