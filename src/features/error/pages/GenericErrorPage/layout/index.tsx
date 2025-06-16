import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import { ExplanationBlock } from "@/shared/components/explanation/ExplanationBlock";
import { BaseButton } from "@/shared/components/toggle/button/BaseButton";
import styles from "./GenericErrorLayout.module.scss";
import { useNavigate } from "react-router-dom";

const GenericErrorLayout = () => {
  const navigate = useNavigate();

  const error = {
    title: "Houve um erro",
    subTitle: "(400) Sua conta já foi verificada.",
  };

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
            <ExplanationBlock title={error.title} subTitle={error.subTitle} />
          </div>

          <div className={styles.buttonContainer}>
            <BaseButton onClick={() => navigate("/")} textLabel={"VOLTAR AO INÍCIO"} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenericErrorLayout;
