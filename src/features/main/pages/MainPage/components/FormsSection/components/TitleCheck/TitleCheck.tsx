import { LuCheck } from "react-icons/lu";
import styles from "./TitleCheck.module.scss";

// Checkbox decorativo ao lado do destaque do título dos Formulários: na entrada
// da seção sobe, é marcado e some ~2s depois (só com movimento liberado)
const TitleCheck = () => (
  <span className={styles.box} aria-hidden>
    <LuCheck className={styles.icon} />
  </span>
);

export default TitleCheck;
