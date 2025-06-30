import styles from "./ResetPasswordLayout.module.scss";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import ResetPasswordCard from "../components/ResetPasswordCard";
import PasswordLogoApp from "@/shared/components/logo/PasswordLogoApp";
import { useResponsive } from "@/shared/hooks/ui/useResponsive";
import images from "@/shared/utils/ui/images/images";

const ResetPasswordLayout = () => {
    const { hardNavigateToMainRoot } = useMainNavigation();
    const { isBetween } = useResponsive();
    const isMobile = isBetween("mobileSmall", "tabletSmall");

    return (
        <div className={styles.container}>
            <div className={styles.headerBackground}>
                <div className={styles.headerWrapper}>
                    {isMobile && (
                        <div
                            className={styles.illustrationMobile}
                            style={{
                                backgroundImage: `url(${images.generic_images.background.reset_password_background_illustration_type_2})`
                            }}
                        />
                    )}
                </div>
            </div>

            <div className={styles.cardWrapper}>
                <div className={styles.iconContainer}>
                    <PasswordLogoApp
                        size={50}
                        variant={"outline-white"}
                        navigateTo={hardNavigateToMainRoot}
                    />
                </div>
                <ResetPasswordCard />
            </div>
        </div>
    );
};

export default ResetPasswordLayout;