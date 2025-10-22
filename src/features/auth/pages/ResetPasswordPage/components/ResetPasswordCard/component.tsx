import images from "@/shared/utils/ui/images/images";
import ResetPasswordForm from "../ResetPasswordForm";
import styles from "./ResetPasswordCard.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const ResetPasswordCard = () => {

    const { isBetween } = useResponsive();
    const isMobile = isBetween("mobileSmall", "tabletSmall");

    return (
        <div className={styles.card}>
            <div className={styles.gridWrapper}
                style={{
                    backgroundImage: isMobile ? "none" : `url(${images.generic_images.background.reset_password_background_illustration})`
                }}
            >
                <div className={styles.formWrapper}>
                    <ResetPasswordForm/>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordCard;
