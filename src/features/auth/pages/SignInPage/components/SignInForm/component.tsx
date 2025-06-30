import { SignInFormProps } from './types';
import ExplanationBlock from '@/shared/components/explanation/ExplanationBlock';
import FormInputField from '@/shared/components/input/FormInputField';
import AuthButton from '@/shared/components/toggle/button/AuthButton';
import AuthPaths from '@/resources/paths/authPaths';

import styles from './SignInForm.module.scss';

import { RememberMeAndForgot } from '@/features/auth/components/RememberMeAndForgot';
import { SingleSignOnContainer } from '@/features/auth/components/SingleSignOnContainer';
import { AuthPromptRedirect } from '@/features/auth/components/AuthPromptRedirect';
import { useResponsive } from '@/shared/hooks/ui/useResponsive';

const SignInForm = (props: SignInFormProps) => {
    const isFormValid = props.signInFormValidation(props.signInForm);
    const isProviderLoading =
        props.googleProviderLogic.googleSignInLoading.loading ||
        props.microsoftProviderLogic.microsoftSignInLoading.loading ||
        props.unisantaProviderLogic.unisantaSignInLoading.loading;

    const isSignInLoading = props.signInLoading.loading || isProviderLoading;
    const { isBetween } = useResponsive();
    const isMobile = isBetween("mobileSmall", "tablet");
    const isAdmin = props.userRole == "administrador";

    return (
        <form onSubmit={props.onFormSubmit} className={styles.container}>
            <div className={styles.titleContainer}>
                <ExplanationBlock
                    title="Entrar"
                    subTitle={`como ${props.userRole || 'funcionário'}`}
                    variant={isMobile ? "light" : "default"}
                />
            </div>

            <div className={styles.inputsContainer}>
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
                    theme={isAdmin ? "admin" : "default"}
                />

                <FormInputField
                    id="password"
                    type={props.showPasswords.password ? 'text' : 'password'}
                    placeholder="Senha"
                    value={props.signInForm.password}
                    onChange={props.handleInputChange('password')}
                    iconLeftName="FaKey"
                    iconColor="#A29E9E"
                    iconRightName={props.showPasswords.password ? 'FaEye' : 'FaEyeSlash'}
                    onIconRightPress={() => props.togglePasswordVisibility('password')}
                    disabled={isSignInLoading}
                    errorMessage={props.signInFormErrors.password}
                    onBlur={() => props.signInFormInputFieldValidation('password')}
                    theme={isAdmin ? "admin" : "default"}
                />

                <RememberMeAndForgot
                    loading={isSignInLoading}
                    remember={props.signInForm.rememberMe}
                    onToggleRemember={props.handleToggleRememberMe}
                    forgotPasswordPath={props.forgotPasswordPath}
                    userRole={props.userRole}
                    variant={isMobile ? "light" : "default"}
                />
            </div>

            <div className={styles.submitContainer}>
                <AuthButton
                    style={{ opacity: isFormValid ? 1 : 0.5 }}
                    type="submit"
                    textLabel="ENTRAR"
                    userRole={props.userRole}
                    disabled={!isFormValid || isProviderLoading}
                    loading={props.signInLoading.loading}
                />
            </div>

            <div className={styles.footerContainer}>
                <SingleSignOnContainer
                    onGoogleSignIn={props.googleProviderLogic.handleGoogleLogin}
                    onMicrosoftSignIn={props.microsoftProviderLogic.handleMicrosoftLogin}
                    onUnisantaSignIn={props.unisantaProviderLogic.handleUnisantaLogin}
                    userRole={props.userRole}
                    loading={isSignInLoading}
                    textType={isMobile ? "light" : "default"}
                />
                <AuthPromptRedirect
                    promptText="Não tem uma conta?"
                    linkText="Cadastre-se"
                    to={AuthPaths.SIGNUP}
                    userRole={props.userRole}
                    promptType={isMobile ? "light" : "default"}
                />
            </div>
        </form>
    );
};

export default SignInForm;
