import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import ExplanationBlock from "@/shared/components/explanation/ExplanationBlock";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
import styles from "./NotFoundLayout.module.scss";
import { useNavigate } from "react-router-dom";

const NotFoundErrorLayout = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.mainContainer}>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.logoCircle}>
            <BaseLogoApp showLabel={false} isLink={false} variant="outline-white" />
          </div>

          <div className={styles.explanationContainer}>
            <ExplanationBlock
              title={"Página não encontrada"}
              subTitle={"(404) A página que você tentou acessar não existe."}
              size={"sm"}
            />
          </div>

          <div className={styles.buttonContainer}>
            <BaseButton
              onClick={() => navigate("/")}
              textLabel={"VOLTAR AO INÍCIO"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundErrorLayout;