import { CountdownMode, CountdownResult } from "@/shared/types/time/countdown.types";

// "default" = vermelho (marca principal). "blue" = azul (usado no header do
// evento ao vivo).
export type CircularCountdownScheme = "default" | "blue";
// "dark" para superfícies escuras (ex: header com vídeo/gradiente escuro).
// "light" para superfícies claras.
export type CircularCountdownTheme = "dark" | "light";

export interface CircularCountdownProps {
  countdown?: CountdownResult | null;
  // fração de tempo decorrido (0→1) — normalmente vinda de
  // useLiveEventCountdown; o arco desenha o tempo RESTANTE (1 - progress),
  // esvaziando conforme o tempo passa.
  progress?: number;
  mode?: CountdownMode;
  scheme?: CircularCountdownScheme;
  theme?: CircularCountdownTheme;
  // diâmetro da rosca em px
  size?: number;
  // rótulo acima da leitura textual (ex: "Termina em")
  label?: string;
  className?: string;
}
