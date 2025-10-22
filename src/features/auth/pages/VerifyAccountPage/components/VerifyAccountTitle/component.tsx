import styles from "./VerifyAccountTitle.module.scss";

const VerifyAccountTitle = () => (
  <div className={styles.titleContainer}>
    <h2 className={styles.title}>Seu link parece estar expirado ou inválido...</h2>
    <span className={styles.subTitle}>
      Seu ticket de verificação de conta expirou. Insira seu e-mail ou nome de seu
      usuário abaixo para requisitar um novo ticket para verificar sua conta.
    </span>
  </div>
);

export default VerifyAccountTitle;
