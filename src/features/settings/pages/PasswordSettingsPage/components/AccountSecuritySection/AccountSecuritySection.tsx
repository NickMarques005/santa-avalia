import { FC } from "react";
import { LuKeyRound, LuMonitorSmartphone } from "react-icons/lu";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import SettingsLinkRow from "@/features/settings/components/SettingsLinkRow";
import { PROVIDERS } from "@/features/settings/pages/LoginMethodsSettingsPage/constants/providerList";
import { useGetUserSessions } from "@/features/settings/services/session";
import { useLoginMethods } from "@/app/contexts/global/user/LoginMethodsContext";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import styles from "./AccountSecuritySection.module.scss";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const AccountSecuritySection: FC = () => {
  const { linkedProviders, isProcessing } = useLoginMethods();
  const { data, isLoading } = useGetUserSessions();

  const providerLabels = PROVIDERS.filter(({ id }) => linkedProviders.includes(id)).map(({ label }) => label);
  const sessionCount = data?.data?.length ?? 0;

  return (
    <SettingsSectionContainer>
      <SettingsSectionHeader
        title="Segurança da conta"
        description="Veja como você acessa sua conta e onde ela está conectada."
      />
      <div className={styles.list}>
        <SettingsLinkRow
          icon={LuKeyRound}
          title="Métodos de login"
          description={isProcessing ? "Carregando..." : providerLabels.join(", ") || "Nenhum método encontrado"}
          to={CompleteSettingsPaths.LOGIN_METHODS}
          actionLabel="Gerenciar"
        />
        <SettingsLinkRow
          icon={LuMonitorSmartphone}
          title="Dispositivos conectados"
          description={isLoading ? "Carregando..." : plural(sessionCount, "sessão ativa", "sessões ativas")}
          to={CompleteSettingsPaths.SESSIONS}
          actionLabel="Gerenciar"
        />
      </div>
    </SettingsSectionContainer>
  );
};

export default AccountSecuritySection;
