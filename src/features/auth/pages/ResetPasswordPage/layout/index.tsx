import styles from "./ResetPasswordLayout.module.scss";
import ResetPasswordCard from "../components/ResetPasswordCard";
import PasswordLogoApp from "@/shared/components/logo/PasswordLogoApp";
import images from "@/shared/utils/ui/images/images";
import { useResetPasswordLayoutHandling } from "../hooks/useResetPasswordLayoutHandling";
import { useValidateResetTokenHandler } from "../hooks/useResetTokenValidation";
import BaseLoaderBox from "@/shared/components/loader/BaseLoaderBox";
import NotAllowedSection from "../components/NotAllowedSection/component";

const ResetPasswordLayout = () => {
    const {
        isMobile,
        hardNavigateToMainRoot
    } = useResetPasswordLayoutHandling();
    const { validateTokenLoading, isTokenValid } = useValidateResetTokenHandler();

    return (
        <div className={styles.container}>
            {validateTokenLoading.loading ? (
                <div className={styles.loadingContainer}>
                    <BaseLoaderBox size={200} />
                </div>
            ) : (
                <div className={styles.wrapper}>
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
                        {isTokenValid ? (
                            <ResetPasswordCard />
                        ) : (
                            <NotAllowedSection />
                        )}
                    </div>
                </div>
            )}
        </div>

    );
};

export default ResetPasswordLayout;