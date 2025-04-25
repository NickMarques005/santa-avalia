

import { UserRole } from "@/types/auth/UserRoleTypes";
import "./styles.css";
import { SignUpFormState } from "@/types/auth/AuthFormTypes";
import ExplanationBlock from "@/shared-components/explanation/ExplanationBlock";
import InputField from "@/shared-components/input/InputField";
import AuthButton from "@/shared-components/toggle/button/AuthButton";
import SingleSignOnContainer from "@/pages/authentication/auth-shared-components/SingleSignOnContainer";
import AuthPromptRedirect from "@/pages/authentication/auth-shared-components/AuthPromptRedirect";

interface SignUpFormProps {
    signUpForm: SignUpFormState;
    handleInputChange: (field: keyof SignUpFormState) => (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    userRole: UserRole;
    loading: boolean;
}

const SignUpForm = ({
    signUpForm,
    handleInputChange,
    onFormSubmit,
    userRole,
    loading
}: SignUpFormProps) => {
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
                    <InputField
                        id={"name"}
                        type={"text"}
                        placeholder={"Nome completo"}
                        value={signUpForm.name}
                        onChange={handleInputChange("name")}
                        iconLeftName={"FaUser"}
                        iconColor={"#A29E9E"}
                    />
                    <InputField
                        id={"email"}
                        type={"email"}
                        placeholder={"Email"}
                        value={signUpForm.email}
                        onChange={handleInputChange("email")}
                        iconLeftName={"FaEnvelope"}
                        iconColor={"#A29E9E"}
                    />
                    <InputField
                        id={"password"}
                        type={"password"}
                        placeholder={"Senha"}
                        value={signUpForm.password}
                        onChange={handleInputChange("password")}
                        iconLeftName={"FaKey"}
                        iconColor={"#A29E9E"}
                    />
                    <InputField
                        id={"confirm-password"}
                        type={"password"}
                        placeholder={"Confirmar senha"}
                        value={signUpForm.confirmPassword}
                        onChange={handleInputChange("confirmPassword")}
                        iconLeftName={"FaKey"}
                        iconColor={"#A29E9E"}
                    />
                </div>

                <div className="sign-up-form-submit-container">
                    <AuthButton
                        type="submit"
                        textLabel={"ENTRAR"}
                        userRole={userRole}
                    />
                </div>

                <div className="sign-up-form-footer-container">
                    <SingleSignOnContainer
                        onGoogleSignIn={() => console.log("Google Login")}
                        onMicrosoftSignIn={() => console.log("Microsoft Login")}
                        userRole={userRole}
                        loading={loading}
                    />

                    <AuthPromptRedirect
                        promptText="Já possui uma conta?"
                        linkText="Entre agora"
                        to={"/auth/entrar"}
                        userRole={userRole}
                    />
                </div>
            </div>
        </form>
    );
};

export default SignUpForm;