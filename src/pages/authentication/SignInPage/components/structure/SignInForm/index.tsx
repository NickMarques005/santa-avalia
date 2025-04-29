
import { UserRole } from '@/types/auth/UserRoleTypes';
import SingleSignOnContainer from '../../../../auth-shared-components/SingleSignOnContainer';
import AuthButton from '@/shared-components/toggle/button/AuthButton';
import RememberMeAndForgot from '../../../../auth-shared-components/RememberMeAndForgot';
import AuthPromptRedirect from '../../../../auth-shared-components/AuthPromptRedirect';
import ExplanationBlock from '@/shared-components/explanation/ExplanationBlock';
import './styles.css';
import AuthPaths from '@/resources/paths/authPaths';
import { SignInFormLogic } from '@/hooks/auth/useSignInForm';
import FormInputField from '@/shared-components/input/FormInputField';
import { UseGoogleProviderLogic } from '@/hooks/auth/useGoogleProvider';

interface SignInFormProps extends SignInFormLogic {
    forgotPasswordPath: string;
    userRole: UserRole;
    googleProviderLogic: UseGoogleProviderLogic;
}

const SignInForm = ({
    signInForm,
    handleInputChange,
    handleToggleRememberMe,
    forgotPasswordPath,
    onFormSubmit,
    userRole,
    signInLoading,
    signInFormValidation,
    showPasswords,
    togglePasswordVisibility,
    signInFormErrors,
    signInFormInputFieldValidation,
    googleProviderLogic
}: SignInFormProps) => {

    const isFormValid = signInFormValidation(signInForm);
    const isSignInLoading = signInLoading.loading || googleProviderLogic.googleSignInLoading.loading;
    const isProviderLoading = googleProviderLogic.googleSignInLoading.loading;

    return (
        <form className="sign-in-form-container" onSubmit={onFormSubmit}>
            <div className="sign-in-form-title-container">
                <ExplanationBlock
                    title={"Entrar"}
                    subTitle={`como ${userRole || "funcionário"}`}
                    variant={"custom-sign-in"}
                />
            </div>

            <div className="sign-in-form-inputs-container">
                <FormInputField
                    id="email"
                    type="email"
                    placeholder="Email"
                    value={signInForm.email}
                    onChange={handleInputChange("email")}
                    iconLeftName="FaEnvelope"
                    iconColor="#A29E9E"
                    disabled={isSignInLoading}
                    errorMessage={signInFormErrors.email}
                    onBlur={() => {signInFormInputFieldValidation("email")}}
                />
                <FormInputField
                    id="password"
                    type={showPasswords.password ? "text" : "password"}
                    placeholder="Senha"
                    value={signInForm.password}
                    onChange={handleInputChange("password")}
                    iconLeftName="FaKey"
                    iconColor="#A29E9E"
                    iconRightName={showPasswords.password ? "FaEye" : "FaEyeSlash"}
                    onIconRightPress={() => togglePasswordVisibility("password")}
                    disabled={isSignInLoading}
                    errorMessage={signInFormErrors.password}
                    onBlur={() => {signInFormInputFieldValidation("password")}}
                />
                <RememberMeAndForgot
                    loading={isSignInLoading}
                    remember={signInForm.rememberMe}
                    onToggleRemember={handleToggleRememberMe}
                    forgotPasswordPath={forgotPasswordPath}
                    userRole={userRole}
                />
            </div>

            <div className="sign-in-form-submit-container">
                <AuthButton
                    style={{
                        opacity: signInFormValidation(signInForm) ? 1 : 0.5
                    }}
                    type="submit"
                    textLabel={"ENTRAR"}
                    userRole={userRole}
                    disabled={!isFormValid || isProviderLoading}
                    loading={signInLoading.loading}
                />
            </div>

            <div className="sign-in-form-footer-container">
                <SingleSignOnContainer
                    onGoogleSignIn={() => googleProviderLogic.handleGoogleSignIn()}
                    onMicrosoftSignIn={() => console.log("Microsoft Login")}
                    userRole={userRole}
                    loading={isSignInLoading}
                />

                <AuthPromptRedirect
                    promptText="Não tem uma conta?"
                    linkText="Cadastre-se"
                    to={AuthPaths.SIGNUP}
                    userRole={userRole}
                />
            </div>
        </form>
    );
};

export default SignInForm;