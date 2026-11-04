import type { CSSProperties } from "react";
import { IconType } from "react-icons";

export type AvatarWrapShape = "circle" | "rounded" | "banner";

// Mesmo sistema de scheme × variant do Button (ver ButtonScheme/ButtonVariant
// em shared/types/components/toggle.types.ts) — só que restrito às 4
// combinações com sentido pra um avatar (sem action/danger/success/warning/
// google aqui, sem outline/ghost/block também).
export type AvatarWrapVariant = "filled" | "glass";
export type AvatarWrapScheme =
  | "primary"
  | "neutral"
  | "white"
  | "admin"
  // Gradiente radial coral/vermelho com vinheta — era o ÚNICO fundo do
  // AvatarWrap antes deste ter scheme/variant. Preservado pra quem já
  // contava com esse visual (ProjectDetailHeader, DisciplineDetailHeader,
  // FormDetailHeader).
  | "sunset"
  // Gradiente framboesa/vinho do bloco "conector" de
  // FormAssignmentDetailHeader (projeto ↔ formulário).
  | "berry"
  // Gradiente teal/cyan do fallback do LiveEventProjectCard — tema do
  // Evento em Andamento (ex.: LiveProjectDetailHeader).
  | "lagoon";

export interface AvatarWrapProps {
  src?: string | null;
  alt: string;
  // ícone de fallback, exibido quando src está ausente
  icon: IconType;
  // tamanho fixo do ícone de fallback — se omitido, é calculado proporcionalmente a `size` (22%, mínimo 14px)
  fallbackIconSize?: number;
  // "circle"/"rounded": lado do quadrado (altura = largura). "banner": só a altura — a largura sempre ocupa 100% do container pai.
  size?: number | string;
  shape?: AvatarWrapShape;
  // Proporção largura/altura customizada (ex: 16 / 9, ou "4 / 3") — só é aplicada quando shape="rounded", permitindo um avatar retangular em vez de quadrado. `size` passa a valer como a largura; a altura é derivada da proporção. Ignorada nas demais shapes.
  aspectRatio?: number | string;
  // Raio dos cantos de shape="rounded"/"banner" (número = px, string = qualquer valor CSS). Padrão: proporcional ao `size` (22%), igual em qualquer tamanho. Ignorado em shape="circle".
  radius?: number | string;
  // Estilo do preenchimento do fallback (sem src) e da borda do wrap — "filled" (padrão) é sólido/opaco, "glass" é translúcido com blur.
  variant?: AvatarWrapVariant;
  // Família de cor do fallback/borda — mesma paleta do Button. Padrão "primary".
  scheme?: AvatarWrapScheme;
  // Cor de fundo do fallback (sem src) — sobrepõe o bg do scheme/variant, ex: para diferenciar avatares por usuário (cor por tema de formulário, por exemplo).
  color?: string;
  className?: string;
  style?: CSSProperties;
}
