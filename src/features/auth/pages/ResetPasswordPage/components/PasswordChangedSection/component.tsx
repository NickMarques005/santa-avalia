import styles from "./PasswordChangedSection.module.scss";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import images from "@/shared/utils/ui/images/images";

interface PasswordChangedSectionProps {
    onBackToLogin: () => void;
}

const PasswordChangedSection = ({ onBackToLogin }: PasswordChangedSectionProps) => {
    return (
        <div className={styles.container}>
            <div className={styles.illustrationContainer}>
                <img
                    src={images.authentication_images.password_changed_illustration}
                    alt="Ilustração de senha redefinida"
                    className={styles.illustration}
                />
            </div>

            <div className={styles.textContainer}>
                <h1 className={styles.title}>Senha alterada com sucesso!</h1>
                <p className={styles.subtitle}>
                    Agora você já pode acessar sua conta com a nova senha cadastrada.
                </p>
            </div>

            <div className={styles.buttonContainer}>
                <BaseButton textLabel="Voltar ao Login" onClick={onBackToLogin} variant="outlined" />
            </div>
        </div>
    );
};

export default PasswordChangedSection;