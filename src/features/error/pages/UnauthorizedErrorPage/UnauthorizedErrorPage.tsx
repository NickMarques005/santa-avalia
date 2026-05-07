import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLogoApp from "@/shared/components/primitives/logo/BaseLogoApp";
import ExplanationBlock from "@/shared/components/composition/instructional/ExplanationBlock";
import styles from "./UnauthorizedErrorLayout.module.scss";
import { useNavigate } from "react-router-dom";

const UnauthorizedErrorLayout = () => {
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
              title="Acesso não autorizado"
              subTitle="(403) Você não tem permissão para acessar esta página."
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

export default UnauthorizedErrorLayout;