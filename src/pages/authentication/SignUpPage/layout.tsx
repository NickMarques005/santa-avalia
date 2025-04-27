import AuthenticationHeader from "@/shared-components/header/AuthenticationHeader";
import { useUserRole } from "../../../providers/auth/UserRoleProvider";
import SignUpForm from "./components/structure/SignUpForm";
import { useSignUpForm } from "@/hooks/auth/useSignUpForm";
import "./styles.css";
import "@styles/sections/auth-section.css";

const SignUpLayout = () => {

    const { userRole, clearRole } = useUserRole();
    const {
        signUpForm,
        handleInputChange,
        onFormSubmit,
        signUpLoading,
        showPasswords,
        togglePasswordVisibility,
        signUpFormValidation,
        signUpFormErrors,
        signUpFormInputFieldValidation
    } = useSignUpForm();
    const authBackground = userRole == "administrador" ? "custom-admin-background" : "custom-default-background";

    return (
        <div className={`auth-container ${authBackground}`}>

            <div className={"sign-up-content-container"}>
                <div className={"sign-up-form-section-container"}>
                    <AuthenticationHeader
                        clearRole={clearRole}
                    />
                    <SignUpForm
                        signUpForm={signUpForm}
                        handleInputChange={handleInputChange}
                        onFormSubmit={onFormSubmit}
                        userRole={userRole}
                        loading={signUpLoading.loading}
                        showPasswords={showPasswords}
                        togglePasswordVisibility={togglePasswordVisibility}
                        signUpFormValidation={signUpFormValidation}
                        signUpFormErrors={signUpFormErrors}
                        signUpFormInputFieldValidation={signUpFormInputFieldValidation}
                    />
                </div>
                <div className={"sign-up-background-container"}>

                </div>
            </div>
        </div>
    );
};

export default SignUpLayout;