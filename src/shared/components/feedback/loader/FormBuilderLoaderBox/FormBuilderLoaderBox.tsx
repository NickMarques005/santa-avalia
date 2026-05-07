import React from "react";
import styles from "./FormBuilderLoaderBox.module.scss";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { FormBuilderLoaderBoxProps } from "./types";
import images from "@/shared/utils/ui/images/images";

const FormBuilderLoaderBox: React.FC<FormBuilderLoaderBoxProps> = ({
  size = 140,
  loaderSize = 50,
  message = "Carregando formulário",
  showMessage = true,
}) => {
  const formBuilderIconSrc = images.form_images.illustrations.generic_form_icon;

  return (
    <div className={styles.loaderWrapper}>
      <div className={styles.loaderContent}>

        <div
          className={styles.iconContainer}
          style={{ width: size, height: size * 1.5 }}
        >
          <div
            className={styles.glowContainer}
            style={{ width: size, height: size * 1.25 }}
          />
          <img
            src={formBuilderIconSrc}
            alt="Form Builder Icon"
            className={styles.iconImage}
            loading="lazy"
          />
          <div className={styles.loaderOverlay}>
            <BaseLoader size={loaderSize} color="#dc2626" />
          </div>
        </div>

        {showMessage && (
          <p className={styles.message}>
            {message}
            <span className={styles.dot}>.</span>
            <span className={styles.dot}>.</span>
            <span className={styles.dot}>.</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default FormBuilderLoaderBox;