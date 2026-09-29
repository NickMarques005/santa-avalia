import React from "react";
import styles from "./EvaluationPageHeader.module.scss";
import images from "@/shared/utils/ui/images/images";

/**
 * Placeholder — usa o ícone genérico de formulário até existir uma
 * ilustração dedicada para o header de avaliação.
 */
const EvaluationFormIllustration: React.FC = () => (
  <img
    src={images.form_images.illustrations.generic_form_icon}
    alt=""
    aria-hidden="true"
    className={styles.formIllustration}
    loading="lazy"
  />
);

export default EvaluationFormIllustration;
