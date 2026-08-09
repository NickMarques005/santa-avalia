import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import { useDeleteAccountHandling } from "./hooks/useDeleteAccountHandling";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import { FaExclamationTriangle } from "react-icons/fa";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import { useDeleteAccountModalHandler } from "./hooks/useDeleteAccountModalHandler";

const DeleteAccountSection: FC = () => {
  const {
    deletingAccount,
    handleDeleteAccount,
    errors,
    values,
    clearValues,
    handleChange,
    validateAll,
  } = useDeleteAccountHandling();

  const { showDeleteAccountModal } = useDeleteAccountModalHandler({
    handleDeleteAccount,
    errors,
    deletingAccount,
    values,
    handleChange,
    validateAll,
    clearValues,
  });

  return (
    <SettingsSectionContainer>
      <SettingsSectionHeader
        title="Excluir conta"
        description="Essa ação é permanente e não pode ser desfeita. Por favor, pense antes de fazer isso."
        icon={<FaExclamationTriangle />}
        variant={"danger"}
      />
      <Button
        onClick={showDeleteAccountModal}
        loading={deletingAccount}
        loadingText="Deletando..."
        width="200px"
        className={"mobile-full-width-control"}
        scheme={"danger"}
        variant={"outline"}
      >
        Deletar sua conta
      </Button>
    </SettingsSectionContainer>
  );
};

export default DeleteAccountSection;
