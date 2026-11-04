import { FC } from "react";
import { LuBookOpen, LuCircleHelp, LuLifeBuoy, LuMail } from "react-icons/lu";
import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import SettingsLinkRow from "@/features/settings/components/SettingsLinkRow";
import { CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import styles from "./HelpSettingsPage.module.scss";

const HELP_LINKS = [
  {
    icon: LuLifeBuoy,
    title: "Central de Ajuda",
    description: "Guias por assunto para tirar dúvidas sobre a plataforma.",
    to: CompleteHelpPaths.ROOT,
  },
  {
    icon: LuCircleHelp,
    title: "Perguntas frequentes",
    description: "Respostas rápidas para as dúvidas mais comuns.",
    to: CompleteHelpPaths.FAQ,
  },
  {
    icon: LuBookOpen,
    title: "Documentação",
    description: "Passo a passo completo de eventos, formulários, avaliações e relatórios.",
    to: CompleteDocumentationPaths.ROOT,
  },
  {
    icon: LuMail,
    title: "Fale conosco",
    description: "Não encontrou o que precisava? Envie uma mensagem para a equipe.",
    to: CompleteHelpPaths.CONTACT,
  },
];

const HelpSettingsPage: FC = () => (
  <SettingsMainContainer
    title="Ajuda"
    description="Encontre respostas, suporte e orientações sobre como usar a plataforma."
  >
    <SettingsSectionContainer>
      <SettingsSectionHeader
        title="Onde encontrar ajuda"
        description="Escolha o recurso que melhor atende à sua dúvida."
      />
      <div className={styles.list}>
        {HELP_LINKS.map((link) => (
          <SettingsLinkRow key={link.to} {...link} />
        ))}
      </div>
    </SettingsSectionContainer>
  </SettingsMainContainer>
);

export default HelpSettingsPage;
