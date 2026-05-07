import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLogoApp from "@/shared/components/primitives/logo/BaseLogoApp";
import ExplanationBlock from "@/shared/components/composition/instructional/ExplanationBlock";
import styles from "./GenericErrorPage.module.scss";
import { useNavigate, useRouteError } from "react-router-dom";

const GenericErrorPage = () => {
  const navigate = useNavigate();
  const error = useRouteError();
  console.error(error);

  return (
    <div className={styles.mainContainer}>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.logoCircle}>
            <BaseLogoApp
              showLabel={false}
              isLink={false}
              variant="outline-white"
            />
          </div>

          <div className={styles.explanationContainer}>
            <ExplanationBlock
              title="Erro inesperado"
              subTitle="(500) Algo deu errado. Tente novamente em instantes."
              size="sm"
            />
          </div>

          <div className={styles.buttonContainer}>
            <Button onClick={() => navigate("/")}>VOLTAR AO INÍCIO</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenericErrorPage;
