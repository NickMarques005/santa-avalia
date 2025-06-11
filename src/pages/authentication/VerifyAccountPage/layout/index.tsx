import { PuffLoader } from "react-spinners";
import { useResendAccountVerification } from "@/shared/hooks/auth/useResendAccountVerification";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useVerifyAccount } from "@/shared/hooks/auth/useVerifyAccount";
import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import { FormInputField } from "@/shared/components/input/FormInputField";
import { BaseButton } from "@/shared/components/toggle/button/DefaultButton";

import * as Styled from "./layout.styled";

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

  const customBackground = verifyAccountLoading.loading
    ? "custom-success-background"
    : "custom-error-background";

  const isFormValid = validateResendForm();

  return (
    <Styled.Container className={customBackground}>
      <Styled.Wrapper>
        <Styled.LogoWrapper>
          <BaseLogoApp isLink={false} showLabel={false} type="outline-white" />
        </Styled.LogoWrapper>

        {verifyAccountLoading.loading ? (
          <Styled.LoadingContainer>
            <PuffLoader
              color="#FFFFFF"
              loading
              size={68}
              aria-label="ícone de carregamento"
              data-testid="loader"
            />
          </Styled.LoadingContainer>
        ) : (
          <Styled.Card>
            <Styled.TitleContainer>
              <Styled.Title>Seu link parece estar expirado ou inválido...</Styled.Title>
              <Styled.SubTitle>
                Seu ticket de verificação de conta expirou. Insira seu e-mail ou nome de seu usuário abaixo para requisitar um novo ticket para verificar sua conta.
              </Styled.SubTitle>
            </Styled.TitleContainer>

            <Styled.Divider />

            <Styled.ContentContainer>
              <Styled.InputWrapper>
                <Styled.InputLabel>Email ou nome do usuário</Styled.InputLabel>
                <FormInputField
                  value={resendAccountVerificationForm.resendEmail}
                  onChange={handleResendAccountVerificationInputChange("resendEmail")}
                  placeholder="Email ou nome do usuário"
                  variant="custom-generic-input-rounded"
                  disabled={resendAccountVerificationLoading.loading || isWaiting}
                  errorMessage={resendAccountVerificationFormErrors.resendEmail}
                  onBlur={() => resendAccountVerificationInputFieldValidation("resendEmail")}
                />
              </Styled.InputWrapper>

              <Styled.ButtonGroup>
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
              </Styled.ButtonGroup>
            </Styled.ContentContainer>
          </Styled.Card>
        )}
      </Styled.Wrapper>
    </Styled.Container>
  );
};

export default VerifyAccountLayout;
