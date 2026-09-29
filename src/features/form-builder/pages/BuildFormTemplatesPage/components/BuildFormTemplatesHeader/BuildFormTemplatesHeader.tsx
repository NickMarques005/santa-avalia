import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import styles from "./BuildFormTemplatesHeader.module.scss";
import { useGoogleFormsImport } from "@/shared/hooks/google/useGoogleFormsImport";
import { SiGoogleforms } from "react-icons/si";

const BuildFormTemplatesHeader: FC = () => {
  const { isImporting, handleImportFromGoogleForms } = useGoogleFormsImport();
  return (
    <SectionHeader
      className={styles.header}
      title="Templates"
      description="Escolha um template para começar seu formulário rapidamente."
      rightContent={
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
      }
    />
  );
};

export default BuildFormTemplatesHeader;
