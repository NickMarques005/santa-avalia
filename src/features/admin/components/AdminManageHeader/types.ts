import type { IconType } from "react-icons";

/** Cor do statIconContainer: default (azul), indigo, success (verde), amber, warning (laranja), danger (vermelho). */
export type AdminManageHeaderTone =
  | "default"
  | "indigo"
  | "success"
  | "amber"
  | "warning"
  | "danger";

/** Cor de destaque do cabeçalho: ícone da página, hover dos stat-cards e selo do mobile. Padrão: purple (o de Usuários e Eventos). */
export type AdminManageHeaderAccent = "blue" | "purple";

export interface AdminManageHeaderStat {
  key: string;
  icon: IconType;
  value: number | string;
  label: string;
  tone?: AdminManageHeaderTone;
}

export interface AdminManageHeaderProps {
  title: string;
  subtitle: string;
  icon: IconType;
  accent?: AdminManageHeaderAccent;
  /** Opcional — sem stats, só o título é exibido. */
  stats?: AdminManageHeaderStat[];
}
