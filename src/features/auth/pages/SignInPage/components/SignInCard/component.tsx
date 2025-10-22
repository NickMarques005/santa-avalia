import images from "@/shared/utils/ui/images/images";
import { AuthPaths } from "@/shared/constants/paths/authPaths";
import { SignInCardProps } from "./types";

import IconBubble from "@/shared/components/bubble/IconBubble";
import SignInForm from "../SignInForm";

import styles from "./SignInCard.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const SignInCard = ({
  background_img,
  userRole
}: SignInCardProps) => {
  const logoImageUnisantaWhite = images.generic_images.logo.unisanta_logo_original_icon_white;

  const isAdmin = userRole === "administrador";
  const bubbleColor = isAdmin ? "#1B3C73" : "#9a3838";
  const borderColor = isAdmin ? "#C6D4EC" : "#f8dddd";

  const { isBetween } = useResponsive();
  const isMobile = isBetween("mobileSmall", "tablet");

  return (
    <div className={styles.cardContainer}>
      {!isMobile && <div className={styles.bubbleWrapper}>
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
            userRole={userRole}
            forgotPasswordPath={AuthPaths.FORGOT_PASSWORD}
          />
        </div>
      </div>
    </div>
  );
};

export default SignInCard;
