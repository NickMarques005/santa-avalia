import React from "react";
import clsx from "clsx";
import styles from "./RandomizeOptionsFeature.module.scss";
import { RandomizeOptionsFeatureProps } from "./types";
import { LuShuffle } from "react-icons/lu";

const RandomizeOptionsFeature: React.FC<RandomizeOptionsFeatureProps> = ({
  themeColor = "blue",
  className,
}) => {
  return (
    <div
      className={clsx(styles.card, styles[`theme-${themeColor}`], className)}
    >
      <div className={styles.iconContainer}>
        <LuShuffle size={20} color="currentColor" />
      </div>
      <div className={styles.content}>
        <h4 className={styles.title}>Ordenar opções aleatoriamente</h4>
        <p className={styles.description}>
          As opções serão apresentadas em ordem aleatória para cada usuário que
          responder o formulário.
        </p>
      </div>
    </div>
  );
};

export default RandomizeOptionsFeature;
