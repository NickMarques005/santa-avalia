import React from "react";
import { Link } from "react-router-dom";

type LinkOwnProps = React.ComponentProps<typeof Link>;

export interface CardLinkProps extends Omit<LinkOwnProps, "to" | "className"> {
  to: string;
  className?: string;
  cardBodyClassName?: string;
  linkLabel: string;
  actions?: React.ReactNode;
  actionsClassName?: string;
  showActionsOnHover?: boolean;
}