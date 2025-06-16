import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import { ExplanationBlock } from "@/shared/components/explanation/ExplanationBlock";
import { BaseButton } from "@/shared/components/toggle/button/BaseButton";
import styles from "./NotFoundLayout.module.scss";
import { useNavigate } from "react-router-dom";

const NotFoundErrorLayout = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.mainContainer}>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <BaseLogoApp
            showLabel={false}
            type={"default"}
            isLink={false}
            variant={"custom-presentation"}
          />

          <div className={styles.explanationContainer}>
            <ExplanationBlock
              title={"Página não encontrada"}
              subTitle={"(404) A página que você tentou acessar não existe."}
            />
          </div>

          <div className={styles.buttonContainer}>
            <BaseButton onClick={() => navigate("/")} textLabel={"VOLTAR AO INÍCIO"} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundErrorLayout;
