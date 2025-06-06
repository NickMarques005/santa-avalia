import { SignInFormProps } from './types';
import { ExplanationBlock } from '@/shared-components/explanation/ExplanationBlock';
import { FormInputField } from '@/shared-components/input/FormInputField';
import { AuthButton } from '@/shared-components/toggle/button/AuthButton';
import AuthPaths from '@/resources/paths/authPaths';

import * as Styled from './SignInForm.styled';
import AuthPromptRedirect from '@/pages/authentication/auth-shared-components/AuthPromptRedirect';
import SingleSignOnContainer from '@/pages/authentication/auth-shared-components/SingleSignOnContainer';
import RememberMeAndForgot from '@/pages/authentication/auth-shared-components/RememberMeAndForgot';

const SignInForm = (props: SignInFormProps) => {

    const isFormValid = props.signInFormValidation(props.signInForm);
    const isProviderLoading = props.googleProviderLogic.googleSignInLoading.loading 
        || props.microsoftProviderLogic.microsoftSignInLoading.loading 
        || props.unisantaProviderLogic.unisantaSignInLoading.loading;

    const isSignInLoading = props.signInLoading.loading || isProviderLoading;

    return (
        <Styled.Container onSubmit={props.onFormSubmit}>
            <Styled.TitleContainer>
                <ExplanationBlock
                    title={"Entrar"}
                    subTitle={`como ${props.userRole || "funcionário"}`}
                    variant={"light"}
                />
            </Styled.TitleContainer>

            <Styled.InputsContainer>
                <FormInputField
                    id="email"
                    type="email"
                    placeholder="Email"
                    value={props.signInForm.email}
                    onChange={props.handleInputChange('email')}
                    iconLeftName="FaEnvelope"
                    iconColor="#A29E9E"
                    disabled={isSignInLoading}
                    errorMessage={props.signInFormErrors.email}
                    onBlur={() => props.signInFormInputFieldValidation('email')}
                />

                <FormInputField
                    id="password"
                    type={props.showPasswords.password ? "text" : "password"}
                    placeholder="Senha"
                    value={props.signInForm.password}
                    onChange={props.handleInputChange('password')}
                    iconLeftName="FaKey"
                    iconColor="#A29E9E"
                    iconRightName={props.showPasswords.password ? "FaEye" : "FaEyeSlash"}
                    onIconRightPress={() => props.togglePasswordVisibility('password')}
                    disabled={isSignInLoading}
                    errorMessage={props.signInFormErrors.password}
                    onBlur={() => props.signInFormInputFieldValidation('password')}
                />

                <RememberMeAndForgot
                    loading={isSignInLoading}
                    remember={props.signInForm.rememberMe}
                    onToggleRemember={props.handleToggleRememberMe}
                    forgotPasswordPath={props.forgotPasswordPath}
                    userRole={props.userRole}
                />
            </Styled.InputsContainer>

            <Styled.SubmitContainer>
                <AuthButton
                    style={{ opacity: isFormValid ? 1 : 0.5 }}
                    type="submit"
                    textLabel="ENTRAR"
                    userRole={props.userRole}
                    disabled={!isFormValid || isProviderLoading}
                    loading={props.signInLoading.loading}
                />
            </Styled.SubmitContainer>

            <Styled.FooterContainer>
                <SingleSignOnContainer
                    onGoogleSignIn={props.googleProviderLogic.handleGoogleLogin}
                    onMicrosoftSignIn={props.microsoftProviderLogic.handleMicrosoftLogin}
                    onUnisantaSignIn={props.unisantaProviderLogic.handleUnisantaLogin}
                    userRole={props.userRole}
                    loading={isSignInLoading}
                />

                <AuthPromptRedirect
                    promptText="Não tem uma conta?"
                    linkText="Cadastre-se"
                    to={AuthPaths.SIGNUP}
                    userRole={props.userRole}
                />
            </Styled.FooterContainer>
        </Styled.Container>
    );
};

export default SignInForm;
