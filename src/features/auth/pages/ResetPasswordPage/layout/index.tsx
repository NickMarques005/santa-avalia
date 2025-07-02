import styles from "./ResetPasswordLayout.module.scss";
import ResetPasswordCard from "../components/ResetPasswordCard";
import PasswordLogoApp from "@/shared/components/logo/PasswordLogoApp";
import images from "@/shared/utils/ui/images/images";
import { useResetPasswordLayoutHandling } from "../hooks/useResetPasswordLayoutHandling";

const ResetPasswordLayout = () => {
    const { 
        isMobile,
        hardNavigateToMainRoot
    } = useResetPasswordLayoutHandling();
    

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
                <ResetPasswordCard/>
            </div>
        </div>
    );
};

export default ResetPasswordLayout;