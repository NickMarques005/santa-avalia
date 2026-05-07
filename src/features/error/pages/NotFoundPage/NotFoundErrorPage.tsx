import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLogoApp from "@/shared/components/primitives/logo/BaseLogoApp";
import ExplanationBlock from "@/shared/components/composition/instructional/ExplanationBlock";
import styles from "./NotFoundErrorPage.module.scss";
import { useNavigate } from "react-router-dom";

const NotFoundErrorPage = () => {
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
            <Button onClick={() => navigate("/")}>{"VOLTAR AO INÍCIO"}</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundErrorPage;