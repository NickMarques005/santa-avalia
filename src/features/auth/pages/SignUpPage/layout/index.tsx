import styles from "./SignUpLayout.module.scss";
import AuthenticationHeader from "@/shared/components/header/AuthenticationHeader";
import SignUpForm from "../components/SignUpForm";
import FloatingCirclesBackground from "@/shared/components/background/FloatingCirclesBackground/component";
import images from "@/shared/utils/ui/images/images";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useUserRole } from "@/app/contexts/global/auth/UserRoleContext";

const SignUpLayout = () => {
  const { userRole, clearRole } = useUserRole();

  const { isBetween } = useResponsive();
  const isMobile = isBetween("mobileSmall", "tablet");

  return (
    <div className={`${styles.layoutWrapper}`}>
      <div className={styles.contentWrapper}>
        <section className={styles.formSection}>
          <AuthenticationHeader
            isMobile={isMobile}
            clearRoleVariant={"outline"}
            variant={isMobile ? "outline-white" : "outline-red"}
            showLabel={!isMobile}
            clearRole={clearRole} />
          <SignUpForm
            userRole={userRole}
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
