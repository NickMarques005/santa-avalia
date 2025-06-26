import { useUserRole } from "@/app/providers/auth/UserRoleProvider";
import { useSignUpForm } from "@/shared/hooks/auth/useSignUpForm";
import { useGoogleProvider } from "@/shared/hooks/auth/useGoogleProvider";
import { useMicrosoftProvider } from "@/shared/hooks/auth/useMicrosoftProvider";
import { useUnisantaProvider } from "@/shared/hooks/auth/useUnisantaProvider";
import styles from "./SignUpLayout.module.scss";
import AuthenticationHeader from "@/shared/components/header/AuthenticationHeader";
import SignUpForm from "../components/SignUpForm";
import FloatingCirclesBackground from "@/shared/components/background/FloatingCirclesBackground/component";
import images from "@/shared/utils/ui/images/images";
import { useBreakpoint } from "@/shared/hooks/ui/useBreakpoint";
import { isMobileOrTablet } from "@/shared/utils/ui/breakpoint/isMobileOrTablet";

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

  const breakpoint = useBreakpoint();
  const isMobileOrTabletScreen = isMobileOrTablet(breakpoint);

  return (
    <div className={`${styles.layoutWrapper}`}>
      <div className={styles.contentWrapper}>
        <section className={styles.formSection}>
          <AuthenticationHeader
            isMobile={isMobileOrTabletScreen}
            clearRoleVariant={"outline"}
            variant={isMobileOrTabletScreen ? "outline-white" : "outline-red"}
            showLabel={!isMobileOrTabletScreen}
            clearRole={clearRole} />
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
        <aside className={styles.backgroundSection}>
          <img className={styles.backgroundIllustration} src={images.generic_images.background.sign_up_background_illustration} alt={"Ilustração do Santa Avalia"} />
          <FloatingCirclesBackground theme={userRole == "administrador" ? "blue" : "red"} />
        </aside>
      </div>
    </div>
  );
};

export default SignUpLayout;
