import images from "@/shared/utils/ui/images/images";
import { WelcomeHeroSlide, WelcomeFeatureSlide, WelcomeSlide } from "../types";
import { UserRole } from "@/shared/types/auth/userRole.types";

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
    "Gerencie eventos acadêmicos do início ao fim — de feiras de ciências a bancas de TCC. Crie projetos, configure avaliações colaborativas e acompanhe os resultados em um único lugar.",
};

// Slide role: Avaliador

const SLIDE_ROLE_AVALIADOR: WelcomeFeatureSlide = {
  key: "role_avaliador",
  layout: "feature",
  backgroundGradient:
    "linear-gradient(145deg, #2e1a1e 0%, #381b4e 50%, #3847b6 100%)",
  title: "Seu papel como avaliador",
  description:
    "No Santa Avalia, você será designado para avaliar projetos em eventos e apresentações de forma prática e organizada. Sua contribuição é essencial para o sucesso acadêmico!",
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
        "Seja designado para avaliar projetos com critérios definidos pelo evento.",
    },
    {
      image: onboarding.report,
      iconBg: "#f0f5fd",
      iconShadowColor: "rgba(21, 62, 128, 0.22)",
      title: "Acompanhe seus resultados",
      description:
        "Veja suas avaliações realizadas e acesse relatórios com análises importantes.",
    },
  ],
};

// Slide role: Gerente

const SLIDE_ROLE_GERENTE: WelcomeFeatureSlide = {
  key: "role_gerente",
  layout: "feature",
  backgroundGradient:
    "linear-gradient(145deg, #2e1a1e 0%, #381b4e 50%, #3847b6 100%)",
  title: "Do evento ao relatório, sem fricção",
  description:
    "Crie o evento, cadastre os projetos dos alunos, monte formulários de avaliação com critérios e pesos customizados, avalie em tempo real e veja os insights consolidados no relatório final.",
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
      description: "Cadastre e acompanhe os projetos dos seus alunos.",
    },
  ],
};

// Slide role: Administrador

const SLIDE_ROLE_ADMIN: WelcomeFeatureSlide = {
  key: "role_admin",
  layout: "feature",
  backgroundGradient:
    "linear-gradient(145deg, #1a1a2e 0%, #2d1b4e 50%, #1a0a3e 100%)",
  title: "Visão completa. Controle total.",
  description:
    "Como administrador, você tem o controle central da plataforma. Gerencie usuários, eventos e o sistema com segurança, transparência e eficiência.",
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
      title: "Gerenciar eventos",
      description:
        "Crie, edite e acompanhe todos os eventos, fases e configurações.",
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
    "linear-gradient(145deg, #1a0a2e 0%, #2d1040 50%, #0f172a 100%)",
  title: "Documentação e suporte",
  description:
    "Acesse guias detalhados e nossa base de conhecimento a qualquer momento pelo menu de ajuda. Em caso de dúvidas ou problemas, nossa equipe de suporte está disponível para ajudar.",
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

// Slides por cargo

export function getSlidesForRole(role: UserRole): WelcomeSlide[] {
  switch (role) {
    case "avaliador":
      return [SLIDE_WELCOME, SLIDE_ROLE_AVALIADOR, SLIDE_SUPPORT];
    case "gerente":
      return [SLIDE_WELCOME, SLIDE_ROLE_GERENTE, SLIDE_SUPPORT];
    case "administrador":
      return [
        SLIDE_WELCOME,
        SLIDE_ROLE_GERENTE,
        SLIDE_ROLE_ADMIN,
        SLIDE_SUPPORT,
      ];
    default:
      return [SLIDE_WELCOME, SLIDE_SUPPORT];
  }
}