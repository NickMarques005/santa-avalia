import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import type { CountdownResult } from "@/shared/types/time/countdown.types";

// Cor de acento do banner. Quem usa decide o tom a partir do próprio domínio
// (status do evento, sessão etc.); o banner só pinta.
export type CountdownBannerTone =
  | "neutral"
  | "brand"
  | "live"
  | "warning"
  | "closed"
  | "success";

export interface DefaultCountdownBannerProps {
  tone?: CountdownBannerTone;
  icon: IconType;
  eyebrow: string;
  title: string;
  description?: ReactNode;
  // Mostra os blocos dias/horas/min/seg enquanto não terminou
  countdown?: CountdownResult | null;
  // Ilustração do canto direito (100% da altura, ~25% da largura). Sem URL o espaço
  // continua reservado com um fundo decorativo — o layout não muda quando ela chegar.
  illustrationSrc?: string | null;
  className?: string;
}
