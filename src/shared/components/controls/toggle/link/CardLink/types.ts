import { LinkProps } from "react-router-dom";

export interface CardLinkProps extends Omit<LinkProps, "to"> {
  to: string;
  children: React.ReactNode;
  className?: string;
  linkLabel: string;
}