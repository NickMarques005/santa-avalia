
import images from "@/shared/utils/ui/images/images";

import SignInCard from "../components/SignInCard";
import AuthenticationHeader from "@/shared/components/header/AuthenticationHeader";

import styles from "./SignInLayout.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useUserRole } from "@/app/contexts/global/auth/UserRoleContext";

const SignInLayout = () => {
  const { userRole, clearRole } = useUserRole();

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
        />
      </div>
    </div>
  );
};

export default SignInLayout;
