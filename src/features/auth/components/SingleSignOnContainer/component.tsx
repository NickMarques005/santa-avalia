import { SingleSignOnContainerProps } from "./types";
import styles from "./SingleSignOnContainer.module.scss";
import { SSOButton } from "@/shared/components/toggle/button/SSOButton";

const SingleSignOnContainer = ({
    onGoogleSignIn,
    onMicrosoftSignIn,
    onUnisantaSignIn,
    dividerText = "ou entre com",
    textType = "default",
    userRole,
    loading
}: SingleSignOnContainerProps) => {
    const isAdmin = userRole === "administrador" ? "admin" : "default";

    return (
        <div className={styles.container}>
            <div className={styles.divider}>
                <span className={styles.line} />
                <span
                    className={`${styles.dividerText} ${
                        textType === "light" ? styles.light : styles.default
                    }`}
                >
                    {dividerText}
                </span>
                <span className={styles.line} />
            </div>

            <div className={styles.buttonsContainer}>
                {userRole === "avaliador" ? (
                    <>
                        <SSOButton
                            type="button"
                            onClick={onGoogleSignIn}
                            provider="google"
                            disabled={loading}
                        />
                        <SSOButton
                            type="button"
                            onClick={onMicrosoftSignIn}
                            provider="microsoft"
                            disabled={loading}
                        />
                    </>
                ) : (
                    <SSOButton
                        type="button"
                        onClick={onUnisantaSignIn}
                        provider="unisanta"
                        variant={isAdmin}
                        disabled={loading}
                    />
                )}
            </div>
        </div>
    );
};

export default SingleSignOnContainer;
