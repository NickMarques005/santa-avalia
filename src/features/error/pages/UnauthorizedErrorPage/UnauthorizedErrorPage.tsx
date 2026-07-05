import BaseLogoApp from "@/shared/components/primitives/logo/BaseLogoApp";
import ExplanationBlock from "@/shared/components/composition/instructional/ExplanationBlock";
import styles from "../../styles/ErrorPage.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";

const UnauthorizedErrorLayout = () => {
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
              title="Acesso não autorizado"
              subTitle="(403) Você não tem permissão para acessar esta página."
              size="md"
            />
          </div>

          <div className={styles.buttonContainer}>
            <ButtonLink to="/" variant="block">
              Voltar ao Início
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedErrorLayout;
