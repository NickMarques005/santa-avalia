import { useUserRole } from "@/app/providers/auth/UserRoleProvider";
import images from "@/shared/utils/ui/images/images";

import { useSignInForm } from "@/shared/hooks/auth/useSignInForm";
import { useGoogleProvider } from "@/shared/hooks/auth/useGoogleProvider";
import { useMicrosoftProvider } from "@/shared/hooks/auth/useMicrosoftProvider";
import { useUnisantaProvider } from "@/shared/hooks/auth/useUnisantaProvider";

import SignInCard from "../components/SignInCard";
import AuthenticationHeader from "@/shared/components/header/AuthenticationHeader";

import styles from "./SignInLayout.module.scss";
import { useResponsive } from "@/shared/hooks/ui/useResponsive";

const SignInLayout = () => {
  const { userRole, clearRole } = useUserRole();

  const signInFormLogic = useSignInForm();
  const googleProviderLogic = useGoogleProvider();
  const microsoftProviderLogic = useMicrosoftProvider();
  const unisantaProviderLogic = useUnisantaProvider();

  const signInBackgroundImage = images.generic_images.background.sign_in_santa_background;

  const authBackground =
    userRole === "administrador" ? "custom-admin-background" : "custom-default-background";

  const { isBetween } = useResponsive();
  const isMobile = isBetween("mobileSmall", "tablet");

  return (
    <div className={`${styles.container} ${authBackground}`}>
      <AuthenticationHeader
        isMobile={isMobile}
        clearRole={clearRole}
        showLabel={!isMobile}
      />
      <div className={styles.content}>
        <SignInCard
          background_img={signInBackgroundImage}
          userRole={userRole}
          signInFormLogic={signInFormLogic}
          googleProviderLogic={googleProviderLogic}
          microsoftProviderLogic={microsoftProviderLogic}
          unisantaProviderLogic={unisantaProviderLogic}
        />
      </div>
    </div>
  );
};

export default SignInLayout;
