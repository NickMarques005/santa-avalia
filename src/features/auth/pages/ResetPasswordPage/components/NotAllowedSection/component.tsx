import BaseButton from "@/shared/components/toggle/button/BaseButton";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import styles from "./NotAllowedSection.module.scss";

const NotAllowedSection = () => {
  const { hardNavigateToForgotPassword } = useAuthAppNavigation();

  return (
    <div className={styles.container}>
      <div className={styles.titleContainer}>
        <h2 className={styles.title}>Token inválido ou expirado</h2>
        <span className={styles.subTitle}>
          Parece que você não tem permissão para mudar sua senha. O link de redefinição pode ter expirado ou já foi utilizado. Tente solicitar uma nova redefinição de senha.
        </span>
      </div>

      <div className={styles.buttonContainer}>
        <BaseButton onClick={hardNavigateToForgotPassword} textLabel="Tentar novamente" />
      </div>
    </div>
  );
};

export default NotAllowedSection;