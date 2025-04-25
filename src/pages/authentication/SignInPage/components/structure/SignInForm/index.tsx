
import { SignInFormState } from '@/types/auth/AuthFormTypes';
import { UserRole } from '@/types/auth/UserRoleTypes';
import InputField from '@/shared-components/input/InputField';
import SingleSignOnContainer from '../../../../auth-shared-components/SingleSignOnContainer';
import AuthButton from '@/shared-components/toggle/button/AuthButton';
import RememberMeAndForgot from '../../../../auth-shared-components/RememberMeAndForgot';
import AuthPromptRedirect from '../../../../auth-shared-components/AuthPromptRedirect';
import ExplanationBlock from '@/shared-components/explanation/ExplanationBlock';
import './styles.css';
import AuthPageLinks from '@/resources/links/AuthPageLinks';

interface SignInFormProps {
    signInForm: SignInFormState;
    handleInputChange: (field: keyof SignInFormState) => (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleToggleRememberMe: (checked: boolean) => void;
    forgotPasswordPath: string;
    onFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    userRole: UserRole;
    loading: boolean;
}

const SignInForm = ({
    signInForm,
    handleInputChange,
    handleToggleRememberMe,
    forgotPasswordPath,
    onFormSubmit,
    userRole,
    loading
}: SignInFormProps) => {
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
                <InputField
                    id="email"
                    type="email"
                    placeholder="Email"
                    value={signInForm.email}
                    onChange={handleInputChange("email")}
                    iconLeftName="FaEnvelope"
                    iconColor="#A29E9E"
                    disabled={loading}
                />
                <InputField
                    id="password"
                    type="password"
                    placeholder="Senha"
                    value={signInForm.password}
                    onChange={handleInputChange("password")}
                    iconLeftName="FaKey"
                    iconColor="#A29E9E"
                    disabled={loading}
                />
                <RememberMeAndForgot
                    loading={loading}
                    remember={signInForm.rememberMe}
                    onToggleRemember={handleToggleRememberMe}
                    forgotPasswordPath={forgotPasswordPath}
                    userRole={userRole}
                />
            </div>

            <div className="sign-in-form-submit-container">
                <AuthButton 
                    type="submit"
                    textLabel={"ENTRAR"}
                    userRole={userRole}
                />
            </div>

            <div className="sign-in-form-footer-container">
                <SingleSignOnContainer
                    onGoogleSignIn={() => console.log("Google Login")}
                    onMicrosoftSignIn={() => console.log("Microsoft Login")}
                    userRole={userRole}
                    loading={loading}
                />

                <AuthPromptRedirect
                    promptText="Não tem uma conta?"
                    linkText="Cadastre-se"
                    to={"/auth/criar-conta"}
                    userRole={userRole}
                />
            </div>

        </form>
    );
};

export default SignInForm;