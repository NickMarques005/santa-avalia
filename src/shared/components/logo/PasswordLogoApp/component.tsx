import images from "@/shared/utils/ui/images/images";
import styles from "./PasswordLogoApp.module.scss";
import clsx from "clsx";
import { PasswordLogoAppProps, PasswordLogoVariant } from "./types";

const PasswordLogoApp = ({
    isLink = true,
    navigateTo,
    variant = "default",
    size = 45,
}: PasswordLogoAppProps) => {
    const getPasswordLogoImage = (logoType: PasswordLogoVariant) => {
        switch (logoType) {
            case "default":
                return images.generic_images.logo.santaavalia_password_icon_default;
            case "outline-white":
                return images.generic_images.logo.santaavalia_password_icon_outline_white;
            default:
                return images.generic_images.logo.santaavalia_password_icon_default;
        }
    };

    const logoImage = (
        <div className={clsx(styles.logoContainer, variant)}>
            <img
                src={getPasswordLogoImage(variant)}
                alt="Ícone de senha - Santa Avalia"
                className={styles.logoImage}
                style={{ width: size, height: size }}
            />
        </div>
    );

    return isLink ? (
        <a className={styles.logoLinkWrapper} onClick={navigateTo}>
            {logoImage}
        </a>
    ) : (
        logoImage
    );
};

export default PasswordLogoApp;
