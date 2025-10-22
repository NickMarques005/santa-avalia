import ActionButton from "@/shared/components/toggle/button/ActionButton"
import { CreateTemplateButtonProps } from "./types";
import styles from "./CreateTemplateButton.module.scss";

const CreateTemplateButton = ({
    nameIcon,
    onCreateTemplate
}: CreateTemplateButtonProps) => {

    return (
        <ActionButton
            onClick={onCreateTemplate}
            content="Criar template"
            nameIcon={nameIcon}
            variant="default"
            className={styles.buttonContainer}
        />
    )
}

export default CreateTemplateButton;