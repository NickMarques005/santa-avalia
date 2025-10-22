import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { AttachFormToProjectButtonProps } from "./types";
import styles from "./AttachFormToProjectButton.module.scss";

export const AttachFormToProjectButton = ({ onClick }: AttachFormToProjectButtonProps) => (
  <SecondaryButton
    text="Anexar a Projeto"
    iconLeftName="FaLink"
    onClick={onClick}
    variant={"simple"}
    className={styles.attachFormButton}
  />
);