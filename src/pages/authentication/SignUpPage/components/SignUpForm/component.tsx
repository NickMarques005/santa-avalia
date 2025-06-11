import * as Styled from "./component.styled";
import { SignUpFormProps } from "./types";

import AuthPaths from "@/resources/paths/authPaths";
import { ExplanationBlock } from "@/shared/components/explanation/ExplanationBlock";
import { FormInputField } from "@/shared/components/input/FormInputField";
import { AuthButton } from "@/shared/components/toggle/button/AuthButton";
import { signUpFormInputs } from "@/shared/constants/inputs/auth/SignUpForm.inputs";
import { ShowPasswordSignUpState } from "@/types/auth/authForm";
import { SingleSignOnContainer } from "@/pages/authentication/_shared-components/SingleSignOnContainer";
import { AuthPromptRedirect } from "@/pages/authentication/_shared-components/AuthPromptRedirect";

const SignUpForm = (props: SignUpFormProps) => {
    const isFormValid = props.signUpFormValidation(props.signUpForm);

    const isProviderLoading =
        props.googleProviderLogic.googleSignInLoading.loading ||
        props.microsoftProviderLogic.microsoftSignInLoading.loading ||
        props.unisantaProviderLogic.unisantaSignInLoading.loading;

    const isSignUpLoading = props.loading || isProviderLoading;

    return (
        <Styled.Container onSubmit={props.onFormSubmit}>
            <Styled.Wrapper>
                <Styled.TitleContainer>
                    <ExplanationBlock
                        title="Cadastrar"
                        subTitle={`como ${props.userRole || "funcionário"}`}
                        variant="light"
                    />
                </Styled.TitleContainer>

                <Styled.InputsContainer>
                    {signUpFormInputs.map((field) => (
                        <FormInputField
                            key={field.id}
                            id={field.id}
                            type={
                                field.key === "password"
                                    ? props.showPasswords.password
                                        ? "text"
                                        : "password"
                                    : field.key === "confirmPassword"
                                        ? props.showPasswords.confirmPassword
                                            ? "text"
                                            : "password"
                                        : field.type
                            }
                            placeholder={field.placeholder}
                            value={props.signUpForm[field.key]}
                            onChange={props.handleInputChange(field.key)}
                            iconLeftName={field.icon}
                            iconColor="#A29E9E"
                            iconRightName={
                                field.iconRight && (field.key === "password" || field.key === "confirmPassword")
                                    ? props.showPasswords[field.key]
                                        ? field.iconRight.show
                                        : field.iconRight.hide
                                    : undefined
                            }
                            onIconRightPress={
                                field.iconRight && (field.key === "password" || field.key === "confirmPassword")
                                    ? () => props.togglePasswordVisibility(field.key as keyof ShowPasswordSignUpState)
                                    : undefined
                            }
                            errorMessage={props.signUpFormErrors[field.key]}
                            errorMessageColor={"light"}
                            onBlur={() => props.signUpFormInputFieldValidation(field.key)}
                            disabled={isSignUpLoading}
                        />
                    ))}
                </Styled.InputsContainer>

                <Styled.SubmitContainer>
                    <AuthButton
                        style={{ opacity: isFormValid ? 1 : 0.5 }}
                        type="submit"
                        textLabel="CADASTRAR"
                        userRole={props.userRole}
                        disabled={!isFormValid}
                        loading={isSignUpLoading}
                    />
                </Styled.SubmitContainer>

                <Styled.FooterContainer>
                    <SingleSignOnContainer
                        onGoogleSignIn={props.googleProviderLogic.handleGoogleRegister}
                        onMicrosoftSignIn={props.microsoftProviderLogic.handleMicrosoftRegister}
                        onUnisantaSignIn={props.unisantaProviderLogic.handleUnisantaRegister}
                        userRole={props.userRole}
                        loading={isSignUpLoading}
                        textType="light"
                        dividerText="ou inscreva-se com"
                    />
                    <AuthPromptRedirect
                        promptText="Já possui uma conta?"
                        linkText="Entre agora"
                        to={AuthPaths.SIGNIN}
                        userRole={props.userRole}
                        promptType="light"
                    />
                </Styled.FooterContainer>
            </Styled.Wrapper>
        </Styled.Container>
    );
};

export default SignUpForm;
