import { FC } from "react";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { useDeleteAccountHandling } from "./hooks/useDeleteAccountHandling";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/component";
import { FaExclamationTriangle } from "react-icons/fa";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import { useDeleteAccountModalHandler } from "./hooks/useDeleteAccountModalHandler";

const DeleteAccountSection: FC = () => {
    const {
        deletingAccount, handleDeleteAccount,
        errors, values, clearValues,
        handleChange, validateAll
    } = useDeleteAccountHandling();

    const { showDeleteAccountModal } = useDeleteAccountModalHandler({
        handleDeleteAccount, errors,
        deletingAccount, values,
        handleChange, validateAll,
        clearValues
    });

    return (
        <SettingsSectionContainer>
            <SettingsSectionHeader
                title="Excluir conta"
                description="Essa ação é permanente e não pode ser desfeita. Por favor, pense antes de fazer isso."
                icon={<FaExclamationTriangle />}
                variant={"danger"}
            />
            <SecondaryButton
                text="Deletar sua conta"
                onClick={showDeleteAccountModal}
                loading={deletingAccount}
                loadingText="Deletando..."
                width="200px"
                variant={"danger"}
            />
        </SettingsSectionContainer>
    );
};

export default DeleteAccountSection;