import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton/component";
import { SimpleExportFormButtonProps } from "./types";
import styles from "./SimpleExportFormButton.module.scss";

const SimpleExportFormButton = ({ onClick }: SimpleExportFormButtonProps) => {
    return (
        <SecondaryButton
            text="Exportar"
            variant="outlined"
            onClick={onClick}
            iconLeftName={"FaFileExport"}
            className={styles.simpleExportButton}
        />
    );
};

export default SimpleExportFormButton;