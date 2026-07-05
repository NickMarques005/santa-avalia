import styles from "./AwaitingApprovalBanner.module.scss";

const AwaitingApprovalBanner = () => {
  return (
    <div className={styles.bannerContainer}>
      <div className={styles.textContent}>
        <h2 className={styles.title}>Sua conta ainda não foi aprovada</h2>
        <p className={styles.description}>
          Para utilizar o sistema, você precisa ter sua conta ativada por um
          administrador. Insira seu e-mail ou nome de usuário abaixo para
          enviar uma solicitação de acesso.
        </p>
      </div>
    </div>
  );
};

export default AwaitingApprovalBanner;