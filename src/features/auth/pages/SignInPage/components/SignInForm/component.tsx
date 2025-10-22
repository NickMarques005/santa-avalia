import { SignInFormProps } from './types';
import ExplanationBlock from '@/shared/components/explanation/ExplanationBlock';
import FormInputField from '@/shared/components/input/FormInputField';
import AuthButton from '@/shared/components/toggle/button/AuthButton';
import { AuthPaths } from '@/shared/constants/paths/authPaths';

import styles from './SignInForm.module.scss';

import { RememberMeAndForgot } from '@/features/auth/components/RememberMeAndForgot';
import { SingleSignOnContainer } from '@/features/auth/components/SingleSignOnContainer';
import { AuthPromptRedirect } from '@/features/auth/components/AuthPromptRedirect';
import { useResponsive } from '@/app/contexts/global/ui/ResponsiveContext';
import { useSignInForm } from '../../hooks/useSignInForm';
import { useSignInHandler } from '@/shared/hooks/auth/useSignInHandler';
import { useProviderRedirect } from '@/shared/hooks/auth/sso-redirect/useProviderRedirect';
import { useGetRedirectResult } from '@/shared/hooks/auth/sso-redirect/useGetRedirectResult';

const SignInForm = (props: SignInFormProps) => {

    const signInLogic = useSignInHandler();
    const { startGoogleRedirect, startMicrosoftRedirect } = useProviderRedirect();

    const { redirectLoading } = useGetRedirectResult({
        action: "signIn",
        providerName: "Google",
    });

    const formHandler = useSignInForm({ signIn: signInLogic.signIn, userRole: props.userRole });

    const isFormValid = formHandler.signInFormValidation(formHandler.signInForm);
    const isProviderLoading = redirectLoading;

    const isSignInLoading = signInLogic.signInLoading.loading || isProviderLoading;
    const { isBetween } = useResponsive();
    const isMobile = isBetween("mobileSmall", "tablet");
    const isAdmin = props.userRole == "administrador";

    return (
        <form onSubmit={formHandler.handleSignInSubmit} className={styles.container}>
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
                    value={formHandler.signInForm.email}
                    onChange={formHandler.handleInputChange('email')}
                    iconLeftName="FaEnvelope"
                    iconColor="#A29E9E"
                    disabled={isSignInLoading}
                    errorMessage={formHandler.signInFormErrors.email}
                    errorMessagePosition={"left"}
                    onBlur={() => formHandler.signInFormInputFieldValidation('email')}
                    theme={isAdmin ? "admin" : "default"}
                />

                <FormInputField
                    id="password"
                    type={formHandler.showPasswords.password ? 'text' : 'password'}
                    placeholder="Senha"
                    value={formHandler.signInForm.password}
                    onChange={formHandler.handleInputChange('password')}
                    iconLeftName="FaKey"
                    iconColor="#A29E9E"
                    iconRightName={formHandler.showPasswords.password ? 'FaEye' : 'FaEyeSlash'}
                    onIconRightPress={() => formHandler.togglePasswordVisibility('password')}
                    disabled={isSignInLoading}
                    errorMessage={formHandler.signInFormErrors.password}
                    onBlur={() => formHandler.signInFormInputFieldValidation('password')}
                    theme={isAdmin ? "admin" : "default"}
                    errorMessagePosition={"left"}
                />

                <RememberMeAndForgot
                    loading={isSignInLoading}
                    remember={formHandler.signInForm.rememberMe}
                    onToggleRemember={formHandler.handleToggleRememberMe}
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
                    loading={signInLogic.signInLoading.loading}
                />
            </div>

            <div className={styles.footerContainer}>
                <SingleSignOnContainer
                    onGoogleSignIn={startGoogleRedirect}
                    onMicrosoftSignIn={startMicrosoftRedirect}
                    onUnisantaSignIn={() => { }}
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
