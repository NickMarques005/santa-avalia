import styles from "./ForgotPasswordForm.module.scss";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import FormInputField from "@/shared/components/input/FormInputField";
import images from "@/shared/utils/ui/images/images";
import { ForgotPasswordFormProps } from "./types";
import { useForgotPasswordFormHandling } from "./hooks/useForgotPasswordFormHandling";

const ForgotPasswordForm = ({
    onSuccessEmailSend
}: ForgotPasswordFormProps) => {

    const {
        email, errorMessage,
        handleChangeEmail,
        handleSubmitForm,
        hardNavigateToSignIn,
        validateForgotPasswordField,
        isLoading
    } = useForgotPasswordFormHandling({ onSuccessEmailSend });

    return (
        <>
            <div className={styles.illustrationContainer}>
                <img
                    src={images.authentication_images.forgot_password_illustration}
                    alt="Ilustração de recuperação de senha"
                    className={styles.illustration}
                />
            </div>

            <div className={styles.content}>
                <div className={styles.textContainer}>
                    <h1 className={styles.title}>Esqueceu sua senha?</h1>
                    <p className={styles.subtitle}>
                        Informe seu endereço de e-mail para receber instruções de recuperação.
                    </p>
                </div>

                <form className={styles.form} onSubmit={handleSubmitForm}>
                    <FormInputField
                        id="email"
                        type="email"
                        placeholder="Endereço de E-mail"
                        iconLeftName="FaEnvelope"
                        iconColor="#A29E9E"
                        value={email}
                        onChange={handleChangeEmail}
                        onBlur={() => validateForgotPasswordField("email")}
                        errorMessage={errorMessage}
                        disabled={isLoading}
                    />
                    <div className={styles.formListButton}>
                        <BaseButton type="submit" textLabel="Enviar" disabled={isLoading} />
                        <BaseButton
                            textLabel="Voltar ao Login"
                            onClick={hardNavigateToSignIn}
                            variant="outlined"
                            disabled={isLoading}
                            loading={isLoading}
                        />
                    </div>
                </form>
            </div>
        </>
    );
};

export default ForgotPasswordForm;
