// shared/layouts/errors/UnauthorizedErrorLayout.tsx
import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import ExplanationBlock from "@/shared/components/explanation/ExplanationBlock";
import BaseButton from "@/shared/components/toggle/button/BaseButton";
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
            <BaseButton
              onClick={() => navigate("/")}
              textLabel="VOLTAR AO INÍCIO"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedErrorLayout;