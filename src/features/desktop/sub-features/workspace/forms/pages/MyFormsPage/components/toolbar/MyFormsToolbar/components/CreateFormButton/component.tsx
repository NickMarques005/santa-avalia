import { CreateFormButtonProps } from "./types";
import ActionButton from "@/shared/components/toggle/button/ActionButton";
import styles from "./CreateFormButton.module.scss";

const CreateFormButton = ({ onClick }: CreateFormButtonProps) => (
  <ActionButton
    content="Criar Formulário"
    nameIcon="FaPlus"
    onClick={onClick}
    variant={"default"}
    className={styles.createFormButton}
  />
);

export default CreateFormButton;