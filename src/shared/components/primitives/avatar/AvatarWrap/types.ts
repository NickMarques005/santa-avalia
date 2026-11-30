import type { CSSProperties } from "react";
import { IconType } from "react-icons";
import type { AvatarScheme, AvatarVariant } from "@/shared/types/components/avatar.types";
import type { NeuroNoiseTuning } from "@/shared/components/primitives/background/NeuroNoiseShader";

export type AvatarWrapShape = "circle" | "rounded" | "banner";

// Temas compartilhados com o AvatarGroup — ver AvatarScheme/AvatarVariant em shared/types/components/avatar.types.ts.
export type AvatarWrapVariant = AvatarVariant;
export type AvatarWrapScheme = AvatarScheme;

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
  // Luz d'água animada sobre o fallback (sem src). true = padrão do <NeuroNoiseShader />; objeto = ajuste fino.
  caustics?: boolean | Partial<NeuroNoiseTuning>;
  className?: string;
  style?: CSSProperties;
}
