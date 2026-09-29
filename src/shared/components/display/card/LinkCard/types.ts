import { ReactNode } from "react";
import { LinkProps } from "react-router-dom";

// Card genérico e clicável que navega via react-router (BaseCard as="link")
// — pra listas de itens que hoje são só visualização (Em atenção, Sem
// responsável acadêmico, Vínculos de formulário) e deveriam levar pro
// recurso específico ao clicar.
export interface LinkCardProps {
  id?: string;
  to: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
  linkProps?: Omit<LinkProps, "to">;
}
