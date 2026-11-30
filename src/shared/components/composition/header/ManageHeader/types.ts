import type { IconType } from "react-icons";

/** Cor do statIconContainer: default (azul), indigo, success (verde), amber, warning (laranja), danger (vermelho). */
export type ManageHeaderTone =
  | "default"
  | "indigo"
  | "success"
  | "amber"
  | "warning"
  | "danger";

/** Cor de destaque do cabeçalho: ícone da página, hover dos stat-cards e selo do mobile. Padrão: purple (o de Usuários e Eventos); red = tema do app fora do admin. */
export type ManageHeaderAccent = "blue" | "purple" | "red";

export interface ManageHeaderStat {
  key: string;
  icon: IconType;
  value: number | string;
  label: string;
  tone?: ManageHeaderTone;
}

export interface ManageHeaderProps {
  title: string;
  subtitle: string;
  icon: IconType;
  accent?: ManageHeaderAccent;
  /** Opcional — sem stats, só o título é exibido. */
  stats?: ManageHeaderStat[];
}
