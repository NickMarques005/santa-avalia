import images from "@/shared/utils/ui/images/images";
import AuthPaths from "@/resources/paths/authPaths";
import { SignInCardProps } from "./types";

import IconBubble from "@/shared/components/bubble/IconBubble";
import SignInForm from "../SignInForm";

import styles from "./SignInCard.module.scss";
import { useBreakpoint } from "@/shared/hooks/ui/useBreakpoint";
import { isMobileOrTablet } from "@/shared/utils/ui/breakpoint/isMobileOrTablet";

const SignInCard = ({
  background_img,
  userRole,
  signInFormLogic,
  googleProviderLogic,
  microsoftProviderLogic,
  unisantaProviderLogic,
}: SignInCardProps) => {
  const logoImageUnisantaWhite = images.generic_images.logo.unisanta_logo_original_icon_white;

  const isAdmin = userRole === "administrador";
  const bubbleColor = isAdmin ? "#1B3C73" : "#9a3838";
  const borderColor = isAdmin ? "#C6D4EC" : "#f8dddd";

  const breakpoint = useBreakpoint();
  const isMobileOrTabletScreen = isMobileOrTablet(breakpoint);

  return (
    <div className={styles.cardContainer}>
      {!isMobileOrTabletScreen && <div className={styles.bubbleWrapper}>
        <IconBubble
          imageSrc={logoImageUnisantaWhite}
          altText={"Imagem Logo da Unisanta"}
          bubbleColor={bubbleColor}
          borderColor={borderColor}
        />
      </div>}

      <div className={styles.contentBox}>
        <div className={styles.backgroundContainer}>
          <img
            className={styles.backgroundImage}
            src={background_img}
            alt={"Imagem ilustrativa da Unisanta"}
          />
        </div>
        <div className={styles.formWrapper}>
          <SignInForm
            signInForm={signInFormLogic.signInForm}
            handleInputChange={signInFormLogic.handleInputChange}
            handleToggleRememberMe={signInFormLogic.handleToggleRememberMe}
            forgotPasswordPath={AuthPaths.FORGOT_PASSWORD}
            onFormSubmit={signInFormLogic.onFormSubmit}
            userRole={userRole}
            signInLoading={signInFormLogic.signInLoading}
            signInFormValidation={signInFormLogic.signInFormValidation}
            showPasswords={signInFormLogic.showPasswords}
            togglePasswordVisibility={signInFormLogic.togglePasswordVisibility}
            signInFormErrors={signInFormLogic.signInFormErrors}
            signInFormInputFieldValidation={signInFormLogic.signInFormInputFieldValidation}
            googleProviderLogic={googleProviderLogic}
            microsoftProviderLogic={microsoftProviderLogic}
            unisantaProviderLogic={unisantaProviderLogic}
          />
        </div>
      </div>
    </div>
  );
};

export default SignInCard;
