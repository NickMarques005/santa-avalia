import { FC } from "react";
import SettingsForm from "@/features/settings/components/SettingsForm";
import SettingsFormGroup from "@/features/settings/components/SettingsFormGroup";
import FormSelectField from "@/shared/components/input/FormSelectField";
import FormTextAreaField from "@/shared/components/input/FormTextAreaField";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { useChangeRoleHandling } from "./hooks/useChangeRoleHandling";
import InfoMessage from "@/shared/components/message/InfoMessage";
import { UserRole } from "@/shared/types/auth/userRole.types";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/component";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";

const ChangeRoleSection: FC = () => {
    const {
        selectedRole,
        setSelectedRole,
        justification,
        setJustification,
        handleSubmit,
        isSubmitting,
        requestSent,
        canRequestChange,
        canChangeDirectly,
        availableRoles,
        emailIsInstitutional,
        user,
    } = useChangeRoleHandling();

    const infoMessage = (() => {
        if (!user) {
            return (
                <InfoMessage
                    title="Usuário não encontrado"
                    description="Você precisa estar logado para alterar seu cargo."
                    variant="error"
                />
            );
        }

        if (requestSent) {
            return (
                <InfoMessage
                    title="Solicitação enviada"
                    description="Sua solicitação foi enviada e será analisada por um administrador."
                    variant="success"
                />
            );
        }

        if (!canRequestChange && !canChangeDirectly) {
            return (
                <InfoMessage
                    title="Troca de cargo não disponível"
                    description={
                        emailIsInstitutional
                            ? "Sua conta atual não tem permissão para solicitar mudança de cargo."
                            : "Apenas usuários com email institucional podem solicitar mudança de cargo."
                    }
                    variant="warning"
                />
            );
        }

        return null;
    })();

    return (
        <SettingsSectionContainer>
            <SettingsSectionHeader
                title="Trocar de cargo"
                description="Gerencie a função do seu perfil no Santa Avalia."
            />
            {infoMessage && infoMessage}

            {(canRequestChange || canChangeDirectly) && (
                <SettingsForm onSubmit={handleSubmit}>
                    <SettingsFormGroup
                        label="Novo cargo desejado"
                        htmlFor="role"
                        description="Escolha o cargo para o qual deseja mudar."
                    >
                        <FormSelectField
                            id="role"
                            options={availableRoles.map((role) => ({
                                label: role.charAt(0).toUpperCase() + role.slice(1),
                                value: role,
                            }))}
                            value={selectedRole as string}
                            onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                            placeholder="Selecione um cargo"
                        />
                    </SettingsFormGroup>

                    {!canChangeDirectly && (
                        <SettingsFormGroup
                            label="Justificativa"
                            htmlFor="justification"
                            description="Explique o motivo da mudança de cargo."
                        >
                            <FormTextAreaField
                                id="justification"
                                placeholder="Escreva uma breve justificativa..."
                                value={justification}
                                onChange={(e) => setJustification(e.target.value)}
                            />
                        </SettingsFormGroup>
                    )}

                    <SecondaryButton
                        type="submit"
                        text={canChangeDirectly ? "Alterar cargo" : "Solicitar mudança de cargo"}
                        loading={isSubmitting}
                        disabled={!selectedRole || isSubmitting}
                        width="260px"
                        variant={canChangeDirectly ? "default" : "outlined"}
                    />
                </SettingsForm>
            )}
        </SettingsSectionContainer>
    );
};

export default ChangeRoleSection;
