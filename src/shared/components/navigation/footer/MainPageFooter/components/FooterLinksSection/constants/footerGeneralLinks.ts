import { LinkGroup } from "../types";
import { CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";

export const FOOTER_GENERAL_LINKS: LinkGroup[] = [
  {
    title: "Institucional",
    links: [
      {
        label: "Sobre a Unisanta",
        href: "https://unisanta.br/instituicao/",
        external: true,
      },
      {
        label: "Portal",
        href: "https://portaleducacional.unisanta.br/",
        external: true,
      },
      {
        label: "Notícias",
        href: "https://noticias.unisanta.br/",
        external: true,
      },
    ],
  },
  {
    title: "Suporte",
    links: [
      {
        label: "Central de Ajuda",
        href: CompleteHelpPaths.ROOT,
        external: false,
      },
      {
        label: "Fale Conosco",
        href: CompleteHelpPaths.CONTACT,
        external: false,
      },
      {
        label: "Perguntas Frequentes",
        href: CompleteHelpPaths.FAQ,
        external: false,
      },
      {
        label: "Documentação",
        href: CompleteDocumentationPaths.ROOT,
        external: false,
      },
    ],
  },
];