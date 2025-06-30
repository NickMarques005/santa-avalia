import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import styles from "./ForgotPasswordLayout.module.scss";
import ForgotPasswordForm from "../components/ForgotPasswordForm";
import EmailSentSection from "../components/EmailSentSection";
import { useForgotPasswordLayoutHandling } from "../hooks/useForgotPasswordLayoutHandling";

const ForgotPasswordLayout = () => {

    const { 
        emailSent,
        hardNavigateToSignIn,
        hardNavigateToMainRoot,
        handleSuccessEmailSend
    } = useForgotPasswordLayoutHandling();

    return (
        <div className={styles.container}>
            <div className={styles.headerBackground}>
                <div className={styles.headerWrapper}>
                    <BaseLogoApp size={50} showLabel={false} variant={"outline-white"} navigateTo={hardNavigateToMainRoot} />
                </div>
            </div>
            <div className={styles.card}>
                <div className={styles.cardWrapper}>
                    {!emailSent ? (
                        <ForgotPasswordForm onSuccessEmailSend={handleSuccessEmailSend} />
                    ) : (
                        <EmailSentSection emailSent={emailSent} onBackToLogin={hardNavigateToSignIn} />
                    )}
                </div>
            </div>
        </div>
    )
}

export default ForgotPasswordLayout;