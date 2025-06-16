import { useUserRole } from "@/app/providers/auth/UserRoleProvider";
import { useSignUpForm } from "@/shared/hooks/auth/useSignUpForm";
import { useGoogleProvider } from "@/shared/hooks/auth/useGoogleProvider";
import { useMicrosoftProvider } from "@/shared/hooks/auth/useMicrosoftProvider";
import { useUnisantaProvider } from "@/shared/hooks/auth/useUnisantaProvider";
import styles from "./SignUpLayout.module.scss";
import { AuthenticationHeader } from "@/shared/components/header/AuthenticationHeader";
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
    signUpFormInputFieldValidation,
  } = useSignUpForm();

  const googleProviderLogic = useGoogleProvider();
  const microsoftProviderLogic = useMicrosoftProvider();
  const unisantaProviderLogic = useUnisantaProvider();

  const authBackground =
    userRole === "administrador"
      ? "custom-admin-background"
      : "custom-default-background";

  return (
    <div className={`${styles.layoutWrapper} ${authBackground}`}>
      <div className={styles.contentWrapper}>
        <section className={styles.formSection}>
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
        </section>
        <aside className={styles.backgroundSection} />
      </div>
    </div>
  );
};

export default SignUpLayout;
