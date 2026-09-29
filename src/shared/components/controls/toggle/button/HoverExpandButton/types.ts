import { IconType } from "react-icons";
import { ButtonScheme, ButtonVariant } from "@/shared/types/components/toggle.types";

export type HoverExpandButtonSize = "xs" | "sm" | "md";

export interface HoverExpandButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onClick" | "children"
  > {
  icon: IconType;
  // texto revelado quando expandido — também fica no DOM (só visualmente
  // colapsado) enquanto recolhido, então continua acessível a leitores de tela.
  label: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  scheme?: ButtonScheme;
  // "block" não se aplica aqui (é width:100%, incompatível com o colapso)
  variant?: Exclude<ButtonVariant, "block">;
  size?: HoverExpandButtonSize;
  disabled?: boolean;
  // false mantém o botão sempre colapsado (ignora hover) — útil quando nem
  // o espaço do hover comporta o texto. Em dispositivos sem hover real
  // (touch, ver useCanHover) o botão já fica sempre colapsado independente
  // deste prop.
  expandOnHover?: boolean;
  className?: string;
}
