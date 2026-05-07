import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import styles from "./BuildFormTemplatesHeader.module.scss";
import { useGoogleFormsImport } from "@/shared/hooks/google/useGoogleFormsImport";
import { SiGoogleforms } from "react-icons/si";

const BuildFormTemplatesHeader: FC = () => {
  const { isImporting, handleImportFromGoogleForms } = useGoogleFormsImport();
  return (
    <header className={styles.header}>
      <div className={styles.textContent}>
        <h2 className={styles.title}>Templates</h2>
        <p className={styles.description}>
          Escolha um template para começar seu formulário rapidamente.
        </p>
      </div>

      <div className={styles.actions}>
        <Button
          scheme="neutral"
          variant="ghost"
          leftIcon={SiGoogleforms}
          onClick={handleImportFromGoogleForms}
          disabled={isImporting}
          className={styles.googleButton}
        >
          Buscar Formulários do Google
        </Button>
      </div>
    </header>
  );
};

export default BuildFormTemplatesHeader;
