import styles from "./EmailSentSection.module.scss";
import { EmailSentSectionProps } from "./types";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import images from "@/shared/utils/ui/images/images";

const EmailSentSection = ({ onBackToLogin, emailSent }: EmailSentSectionProps) => {
    return (
        <>
            <div className={styles.illustrationContainer}>
                <img
                    src={images.authentication_images.email_sent_illustration}
                    alt="Ilustração de confirmação"
                    className={styles.illustration}
                />
            </div>

            <div className={styles.textContainer}>
                <h1 className={styles.title}>E-mail enviado!</h1>
                <p className={styles.subtitle}>
                    Enviamos um link de recuperação de senha para o endereço <strong>{emailSent}</strong>.
                </p>
                <p className={styles.subtitle}>
                    Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
                </p>
            </div>

            <div className={styles.buttonContainer}>
                <BaseButton textLabel="Voltar ao Login" onClick={onBackToLogin} variant="outlined" />
            </div>
        </>
    );
};

export default EmailSentSection;
