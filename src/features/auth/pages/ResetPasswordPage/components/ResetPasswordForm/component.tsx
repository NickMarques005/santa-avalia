import FormInputField from "@/shared/components/input/FormInputField";
import styles from "./ResetPasswordForm.module.scss";
import BaseButton from "@/shared/components/toggle/button/BaseButton";

const ResetPasswordForm = () => {
    return (
        <div className={styles.formContainer}>
            <div className={styles.textContainer}>
                <h1 className={styles.title}>Redefinir Senha</h1>
                <p className={styles.subtitle}>
                    Insira sua nova senha para redefinir o acesso à sua conta.
                </p>
            </div>

            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                <FormInputField
                    id="new-password"
                    type="password"
                    placeholder="Nova Senha"
                    iconLeftName="FaLock"
                    iconColor="#A29E9E"
                    value=""
                    onChange={() => {}}
                />
                <FormInputField
                    id="confirm-password"
                    type="password"
                    placeholder="Repita a Nova Senha"
                    iconLeftName="FaLock"
                    iconColor="#A29E9E"
                    value=""
                    onChange={() => {}}
                />

                <div className={styles.formListButton}>
                    <BaseButton
                        type="submit"
                        textLabel="Alterar"
                        onClick={() => {}}
                    />
                </div>
            </form>
        </div>
    );
};

export default ResetPasswordForm;