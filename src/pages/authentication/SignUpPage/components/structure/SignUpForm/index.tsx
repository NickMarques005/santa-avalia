

import { UserRole } from "@/types/auth/UserRoleTypes";
import "./styles.css";
import { ShowPasswordSignUpState, SignUpFormState } from "@/types/auth/AuthFormTypes";
import ExplanationBlock from "@/shared-components/explanation/ExplanationBlock";
import AuthButton from "@/shared-components/toggle/button/AuthButton";
import SingleSignOnContainer from "@/pages/authentication/auth-shared-components/SingleSignOnContainer";
import AuthPromptRedirect from "@/pages/authentication/auth-shared-components/AuthPromptRedirect";
import AuthPaths from "@/resources/paths/authPaths";
import FormInputField from "@/shared-components/input/FormInputField";
import { UseGoogleProviderLogic } from "@/hooks/auth/useGoogleProvider";
import { UseMicrosoftProviderLogic } from "@/hooks/auth/useMicrosoftProvider";
import { UseUnisantaProviderLogic } from "@/hooks/auth/useUnisantaProvider";

interface SignUpFormProps {
    signUpForm: SignUpFormState;
    handleInputChange: (field: keyof SignUpFormState) => (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    userRole: UserRole;
    loading: boolean;
    showPasswords: ShowPasswordSignUpState;
    togglePasswordVisibility: (field: keyof ShowPasswordSignUpState) => void;
    signUpFormValidation: (signUpForm: SignUpFormState) => boolean;
    signUpFormErrors: Partial<Record<keyof SignUpFormState, string>>;
    signUpFormInputFieldValidation: (field: keyof SignUpFormState) => void;
    googleProviderLogic: UseGoogleProviderLogic;
    microsoftProviderLogic: UseMicrosoftProviderLogic;
    unisantaProviderLogic: UseUnisantaProviderLogic;
}

const SignUpForm = ({
    signUpForm,
    handleInputChange,
    onFormSubmit,
    userRole,
    loading,
    showPasswords,
    togglePasswordVisibility,
    signUpFormValidation,
    signUpFormErrors,
    signUpFormInputFieldValidation,
    googleProviderLogic,
    microsoftProviderLogic,
    unisantaProviderLogic
}: SignUpFormProps) => {

    const isFormValid = signUpFormValidation(signUpForm);
    const isProviderLoading = googleProviderLogic.googleSignInLoading.loading 
    || microsoftProviderLogic.microsoftSignInLoading.loading || unisantaProviderLogic.unisantaSignInLoading.loading;
    const isSignUpLoading = loading
        || isProviderLoading;

    return (
        <form className="sign-up-form-container" onSubmit={onFormSubmit}>
            <div className="sign-up-form-wrapper">
                <div className="form-title-container">
                    <ExplanationBlock
                        title={"Cadastrar"}
                        subTitle={`como ${userRole || "funcionário"}`}
                        variant={"custom-explanation-light"}
                    />
                </div>

                <div className="sign-up-form-inputs-container">
                    <FormInputField
                        id={"name"}
                        type={"text"}
                        placeholder={"Nome completo"}
                        value={signUpForm.name}
                        onChange={handleInputChange("name")}
                        iconLeftName={"FaUser"}
                        iconColor={"#A29E9E"}
                        errorMessage={signUpFormErrors.name}
                        onBlur={() => {signUpFormInputFieldValidation("name")}}
                        disabled={isSignUpLoading}
                    />
                    <FormInputField
                        id={"email"}
                        type={"email"}
                        placeholder={"Email"}
                        value={signUpForm.email}
                        onChange={handleInputChange("email")}
                        iconLeftName={"FaEnvelope"}
                        iconColor={"#A29E9E"}
                        errorMessage={signUpFormErrors.email}
                        onBlur={() => {signUpFormInputFieldValidation("email")}}
                        disabled={isSignUpLoading}
                    />
                    <FormInputField
                        id={"password"}
                        type={showPasswords.password ? "text" : "password"}
                        placeholder={"Senha"}
                        value={signUpForm.password}
                        onChange={handleInputChange("password")}
                        iconLeftName={"FaKey"}
                        iconColor={"#A29E9E"}
                        iconRightName={showPasswords.password ? "FaEye" : "FaEyeSlash"}
                        onIconRightPress={() => togglePasswordVisibility("password")}
                        errorMessage={signUpFormErrors.password}
                        onBlur={() => {signUpFormInputFieldValidation("password")}}
                        disabled={isSignUpLoading}
                    />
                    <FormInputField
                        id={"confirm-password"}
                        type={showPasswords.confirmPassword ? "text" : "password"}
                        placeholder={"Confirmar senha"}
                        value={signUpForm.confirmPassword}
                        onChange={handleInputChange("confirmPassword")}
                        iconLeftName={"FaKey"}
                        iconColor={"#A29E9E"}
                        iconRightName={showPasswords.confirmPassword ? "FaEye" : "FaEyeSlash"}
                        onIconRightPress={() => togglePasswordVisibility("confirmPassword")}
                        errorMessage={signUpFormErrors.confirmPassword}
                        onBlur={() => {signUpFormInputFieldValidation("confirmPassword")}}
                        disabled={isSignUpLoading}
                    />
                </div>

                <div className="sign-up-form-submit-container">
                    <AuthButton
                        style={{
                            opacity: isFormValid ? 1 : 0.5
                        }}
                        type={"submit"}
                        textLabel={"CADASTRAR"}
                        userRole={userRole}
                        disabled={!isFormValid}
                        loading={isSignUpLoading}
                    />
                </div>

                <div className="sign-up-form-footer-container">
                    <SingleSignOnContainer
                        onGoogleSignIn={() => googleProviderLogic.handleGoogleRegister()}
                        onMicrosoftSignIn={() => microsoftProviderLogic.handleMicrosoftRegister()}
                        onUnisantaSignIn={() => unisantaProviderLogic.handleUnisantaRegister()}
                        userRole={userRole}
                        loading={isSignUpLoading}
                        textType={"light"}
                        dividerText={"ou inscreva-se com"}
                    />

                    <AuthPromptRedirect
                        promptText="Já possui uma conta?"
                        linkText="Entre agora"
                        to={AuthPaths.SIGNIN}
                        userRole={userRole}
                        promptType={"light"}
                    />
                </div>
            </div>
        </form>
    );
};

export default SignUpForm;