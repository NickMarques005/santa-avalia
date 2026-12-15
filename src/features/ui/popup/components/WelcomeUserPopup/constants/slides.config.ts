import images from "@/shared/utils/ui/images/images";
import { WelcomeHeroSlide, WelcomeFeatureSlide, WelcomeSlide } from "../types";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { userHasPermissionBasedOnRole } from "@/shared/utils/permissions/userPermissions";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import { helpRootPath } from "@/shared/constants/paths/main/helpPaths";

export const WELCOME_POPUP_KEY = "welcome_v1";
export const WELCOME_POPUP_VERSION = 1;

const { onboarding } = images.popup_images;

// Slide 1: Boas-vindas

const SLIDE_WELCOME: WelcomeHeroSlide = {
  key: "welcome",
  layout: "hero",
  backgroundImage: onboarding.hero_section_background,
  backgroundGradient:
    "linear-gradient(145deg, #0f182a 0%, #1c2d47 50%, #112c4a 100%)",
  title: "Bem-vindo ao Santa Avalia",
  message:
    "Organize eventos e apresentações acadêmicas do início ao fim — de feiras de ciências a bancas de TCC. Cadastre projetos, monte formulários de avaliação, acompanhe tudo em tempo real e consolide os resultados em relatórios.",
};

// Funcionalidade: avaliar (ACCESS_EVALUATION_PAGE)

const SLIDE_FEATURE_EVALUATE: WelcomeFeatureSlide = {
  key: "feature_evaluate",
  permission: "ACCESS_EVALUATION_PAGE",
  layout: "feature",
  backgroundGradient:
    "linear-gradient(145deg, #2e1a1e 0%, #381b4e 50%, #3847b6 100%)",
  backgroundImage: onboarding.feature_evaluate_section_illustration,
  title: "Avaliações práticas e organizadas",
  description:
    "Quando você for designado para avaliar projetos em eventos e apresentações — ou pegar um vínculo aberto —, tudo fica em um só lugar: a agenda, os formulários com os critérios e o histórico das suas avaliações.",
  cta: {
    label: "Ver minhas avaliações",
    to: CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS,
  },
  featureLayout: "list",
  features: [
    {
      image: onboarding.event,
      iconBg: "#ffeff2",
      iconShadowColor: "rgba(216, 29, 29, 0.22)",
      title: "Participe de eventos",
      description:
        "Acesse os eventos disponíveis e confira sua agenda de avaliações.",
    },
    {
      image: onboarding.evaluation,
      iconBg: "#f4fff1",
      iconShadowColor: "rgba(81, 190, 18, 0.22)",
      title: "Avalie projetos e apresentações",
      description:
        "Responda o formulário com os critérios definidos, com cronômetro e salvamento automático.",
    },
    {
      image: onboarding.report,
      iconBg: "#f0f5fd",
      iconShadowColor: "rgba(21, 62, 128, 0.22)",
      title: "Acompanhe seus resultados",
      description:
        "Veja as avaliações que você enviou e os resultados quando a organização divulgar.",
    },
  ],
};

// Funcionalidade: organizar eventos (CREATE_EVENT)

const SLIDE_FEATURE_MANAGE_EVENTS: WelcomeFeatureSlide = {
  key: "feature_manage_events",
  permission: "CREATE_EVENT",
  layout: "feature",
  backgroundGradient:
    "linear-gradient(145deg, #2e1a1e 0%, #381b4e 50%, #3847b6 100%)",
  backgroundImage: onboarding.feature_manage_events_section_illustration,
  title: "Do evento ao relatório, sem fricção",
  description:
    "Crie o evento, cadastre ou importe os projetos dos alunos, monte formulários com critérios e pesos customizados, acompanhe as avaliações em tempo real e consolide os resultados nos relatórios.",
  cta: {
    label: "Ir para meus eventos",
    to: CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
  },
  featureLayout: "grid",
  features: [
    {
      image: onboarding.event,
      iconBg: "#fff1f2",
      iconShadowColor: "rgba(190, 18, 60, 0.22)",
      title: "Eventos Acadêmicos",
      description:
        "Organize feiras, bancas e jornadas com formulários personalizados.",
    },
    {
      image: onboarding.project,
      iconBg: "#eff6ff",
      iconShadowColor: "rgba(29, 78, 216, 0.22)",
      title: "Gestão de Projetos",
      description: "Cadastre os projetos um a um ou importe por planilha CSV.",
    },
    {
      image: onboarding.report,
      iconBg: "#f0f5fd",
      iconShadowColor: "rgba(21, 62, 128, 0.22)",
      title: "Relatórios",
      description: "Gere relatórios em PDF, Word ou Excel com notas, premiação e análises.",
    },
  ],
};

// Funcionalidade: painel do admin (ACCESS_ADMIN_PANEL)

const SLIDE_FEATURE_ADMIN_PANEL: WelcomeFeatureSlide = {
  key: "feature_admin_panel",
  permission: "ACCESS_ADMIN_PANEL",
  layout: "feature",
  backgroundGradient:
    "linear-gradient(145deg, #2e1a1e 0%, #4a1b4e 50%, #7a35c2 100%)",
  backgroundImage: onboarding.feature_admin_panel_section_illustration,
  title: "Visão completa. Controle total.",
  description:
    "O painel do admin é o controle central da plataforma: gerencie usuários, eventos e o sistema com segurança, transparência e eficiência.",
  cta: { label: "Abrir painel do admin", to: CompleteAppPaths.ADMIN },
  featureLayout: "list",
  features: [
    {
      image: onboarding.users,
      iconBg: "#f1fff1",
      iconShadowColor: "rgba(24, 190, 18, 0.22)",
      title: "Gerenciar usuários",
      description:
        "Cadastre, edite funções e controle permissões de acesso à plataforma.",
    },
    {
      image: onboarding.management,
      iconBg: "#eff6ff",
      iconShadowColor: "rgba(216, 29, 85, 0.22)",
      title: "Gerenciar eventos e relatórios",
      description:
        "Acompanhe todos os eventos e relatórios da plataforma, com lixeira para restaurar o que foi excluído.",
    },
    {
      image: onboarding.activity,
      iconBg: "#eee8fe",
      iconShadowColor: "rgba(66, 7, 161, 0.22)",
      title: "Logs do sistema",
      description:
        "Monitore atividades, acessos e eventos importantes de forma detalhada.",
    },
    {
      image: onboarding.security,
      iconBg: "#f0f1fd",
      iconShadowColor: "rgba(22, 20, 166, 0.22)",
      title: "Saúde da aplicação",
      description:
        "Acompanhe o desempenho, uptime e indicadores de saúde da plataforma.",
    },
    {
      image: onboarding.database,
      iconBg: "#fff9f5",
      iconShadowColor: "rgba(206, 120, 34, 0.22)",
      title: "Armazenamento de arquivos",
      description:
        "Gerencie o uso do armazenamento, arquivos enviados e faça manutenções.",
    },
  ],
};

// Slide: Suporte (todos)

const SLIDE_SUPPORT: WelcomeFeatureSlide = {
  key: "support",
  layout: "feature",
  backgroundGradient:
    "linear-gradient(145deg, #1e1a2e 0%, #1b3550 50%, #2f86b8 100%)",
  backgroundImage: onboarding.feature_document_support_section_illustration,
  title: "Documentação e suporte",
  description:
    "Acesse guias detalhados e nossa base de conhecimento a qualquer momento pelo menu de ajuda. Em caso de dúvidas ou problemas, nossa equipe de suporte está disponível para ajudar.",
  cta: { label: "Central de ajuda", to: helpRootPath() },
  featureLayout: "grid",
  features: [
    {
      image: onboarding.book,
      iconBg: "#fdf1ff",
      iconShadowColor: "rgba(181, 18, 190, 0.22)",
      title: "Guias e tutoriais",
      description: "Aprenda passo a passo com nossos materiais detalhados.",
    },
    {
      image: onboarding.help,
      iconBg: "#ffeff5",
      iconShadowColor: "rgba(216, 29, 48, 0.22)",
      title: "Base de conhecimento",
      description: "Encontre respostas rápidas para as dúvidas mais comuns.",
    },
    {
      image: onboarding.support,
      iconBg: "#f4f8ff",
      iconShadowColor: "rgba(28, 60, 175, 0.22)",
      title: "Suporte especializado",
      description:
        "Nossa equipe está pronta para te atender sempre que precisar.",
    },
  ],
};

// Ordem fixa; cada slide de funcionalidade só aparece para quem tem a permissão.

const SLIDES: WelcomeSlide[] = [
  SLIDE_WELCOME,
  SLIDE_FEATURE_EVALUATE,
  SLIDE_FEATURE_MANAGE_EVENTS,
  SLIDE_FEATURE_ADMIN_PANEL,
  SLIDE_SUPPORT,
];

export function getSlidesForRole(role: UserRole): WelcomeSlide[] {
  return SLIDES.filter(
    (slide) =>
      !slide.permission || userHasPermissionBasedOnRole(role, slide.permission),
  );
}

/** Funcionalidades que o cargo novo liberou e o anterior não tinha (popup "Seu cargo mudou"). */
export function getUnlockedFeatureSlides(previous: UserRole, next: UserRole): WelcomeFeatureSlide[] {
  return SLIDES.filter(
    (slide): slide is WelcomeFeatureSlide =>
      slide.layout === "feature" &&
      !!slide.permission &&
      userHasPermissionBasedOnRole(next, slide.permission) &&
      !userHasPermissionBasedOnRole(previous, slide.permission),
  );
}
