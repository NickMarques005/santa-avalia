import styles from "./FooterBottomSection.module.scss";
import { useFooterBottomSection } from "./hooks/useFooterBottomSection";

const FooterBottomSection: React.FC = () => {
  const { year } = useFooterBottomSection();

  return (
    <div className={styles.bottomSection}>
      <p>© {year} Santa Avalia. Todos os direitos reservados.</p>
      <p>
        <a href="#">Política de Cookies</a> |{" "}
        <a href="#">Política de Privacidade</a> |{" "}
        <a href="#">Termos de Uso</a>
      </p>
    </div>
  );
};

export default FooterBottomSection;
