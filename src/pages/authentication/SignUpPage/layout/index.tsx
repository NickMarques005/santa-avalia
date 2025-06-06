
import { useUserRole } from "@/providers/auth/UserRoleProvider";
import { useSignUpForm } from "@/hooks/auth/useSignUpForm";
import { useGoogleProvider } from "@/hooks/auth/useGoogleProvider";
import { useMicrosoftProvider } from "@/hooks/auth/useMicrosoftProvider";
import { useUnisantaProvider } from "@/hooks/auth/useUnisantaProvider";
import * as Styled from "./layout.styled";
import "@styles/sections/auth-section.css";
import { AuthenticationHeader } from "@/shared-components/header/AuthenticationHeader";
import { SignUpForm } from "../components/SignUpForm";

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

    const googleProviderLogic = useGoogleProvider();
    const microsoftProviderLogic = useMicrosoftProvider();
    const unisantaProviderLogic = useUnisantaProvider();

    const authBackground = userRole === "administrador" ? "custom-admin-background" : "custom-default-background";

    return (
        <Styled.LayoutWrapper className={`auth-container ${authBackground}`}>
            <Styled.ContentWrapper>
                <Styled.FormSection>
                    <AuthenticationHeader clearRole={clearRole} />
                    <SignUpForm
                        signUpForm={signUpForm}
                        handleInputChange={handleInputChange}
                        onFormSubmit={onFormSubmit}
                        userRole={userRole}
                        loading={signUpLoading}
                        showPasswords={showPasswords}
                        togglePasswordVisibility={togglePasswordVisibility}
                        signUpFormValidation={signUpFormValidation}
                        signUpFormErrors={signUpFormErrors}
                        signUpFormInputFieldValidation={signUpFormInputFieldValidation}
                        googleProviderLogic={googleProviderLogic}
                        microsoftProviderLogic={microsoftProviderLogic}
                        unisantaProviderLogic={unisantaProviderLogic}
                    />
                </Styled.FormSection>
                <Styled.BackgroundSection />
            </Styled.ContentWrapper>
        </Styled.LayoutWrapper>
    );
};

export default SignUpLayout;
