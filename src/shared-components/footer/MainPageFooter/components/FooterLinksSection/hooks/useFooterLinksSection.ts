import { LinkGroup } from "../types";

export function useFooterLinksSection() {
  const linkGroups: LinkGroup[] = [
    {
      title: "Institucional",
      links: [
        { label: "Sobre nós", href: "#" },
        { label: "Contato", href: "#" },
        { label: "Blog", href: "#" },
      ],
    },
    {
      title: "Suporte",
      links: [
        { label: "Central de ajuda", href: "#" },
        { label: "Fale conosco", href: "#" },
        { label: "FAQs", href: "#" },
      ],
    },
  ];

  return { linkGroups };
}
