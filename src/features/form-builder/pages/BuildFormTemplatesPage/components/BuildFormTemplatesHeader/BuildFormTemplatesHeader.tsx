import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import styles from "./BuildFormTemplatesHeader.module.scss";
import { SiGoogleforms } from "react-icons/si";

interface BuildFormTemplatesHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onPickGoogleForm: () => void;
  isGoogleBusy: boolean;
}

const BuildFormTemplatesHeader: FC<BuildFormTemplatesHeaderProps> = ({
  search,
  onSearchChange,
  onPickGoogleForm,
  isGoogleBusy,
}) => {
  return (
    <SectionHeader
      className={styles.header}
      title="Templates"
      description="Escolha um template para adicionar ao formulário ou substituir o conteúdo dele."
      rightContent={
        <div className={styles.actions}>
          <SearchDynamicInputField
            value={search}
            onChange={onSearchChange}
            placeholder="Buscar templates..."
            variant="filled"
            inputSize="md"
          />
          <Button
            scheme="neutral"
            variant="ghost"
            leftIcon={SiGoogleforms}
            onClick={onPickGoogleForm}
            disabled={isGoogleBusy}
            loading={isGoogleBusy}
            className={styles.googleButton}
          >
            Buscar Formulários do Google
          </Button>
        </div>
      }
    />
  );
};

export default BuildFormTemplatesHeader;
