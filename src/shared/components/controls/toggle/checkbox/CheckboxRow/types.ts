import { IconType } from "react-icons";

export type CheckboxRowVariant = "default" | "admin" | "green" | "white";

export interface CheckboxRowProps {
  id: string;
  label: string;
  hint?: string;
  // Texto secundário mais longo, abaixo do hint (ex.: descrição da
  // disciplina) — opcional e independente de hint, que fica pra rótulos
  // curtos (ex.: contagem).
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  variant?: CheckboxRowVariant;
  disabled?: boolean;
  // Avatar é opcional de verdade: o slot só aparece quando avatarUrl e/ou
  // avatarFallbackIcon são informados — chamadas existentes (sem nenhum
  // dos dois) continuam sem avatar, como antes.
  avatarUrl?: string;
  // Ícone customizável do fallback (quando avatarUrl ausente ou falha ao
  // carregar). Só é usado se o slot de avatar estiver ativo.
  avatarFallbackIcon?: IconType;
  // Cor de tema pro slot de avatar (ex: cores de tema de formulário) — quando
  // informada, o círculo vira um iconWrap "themed" (fundo suave + ícone na
  // cor), sobrepondo a cor padrão/estado checked. Independe de avatarUrl.
  avatarThemeColor?: string;
  // Cor do estado marcado na variante default (ex.: cor do tema do form). Sem ela, o vermelho do app.
  accentColor?: string;
}