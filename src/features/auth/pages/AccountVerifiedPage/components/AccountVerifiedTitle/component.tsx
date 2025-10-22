import styles from "./AccountVerifiedTitle.module.scss";

const AccountVerifiedTitle = () => (
    <div className={styles.titleContainer}>
        <h2 className={styles.title}>Conta Verificada!</h2>
        <span className={styles.subTitle}>Sua conta foi verificada com sucesso. Agora você já pode acessar sua conta.</span>
    </div>
);

export default AccountVerifiedTitle;