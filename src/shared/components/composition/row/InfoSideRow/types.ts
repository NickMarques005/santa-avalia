import type { ReactNode } from "react";

export interface InfoSideRowProps {
  // Bloco principal (ex.: ícone + texto). Encolhe/quebra normalmente.
  info: ReactNode;
  // Bloco lateral (ex.: horário, badge). Não encolhe; quando o espaço
  // acaba, o flex-wrap joga esse bloco para uma nova linha, abaixo do info.
  side: ReactNode;
  className?: string;
  infoClassName?: string;
  sideClassName?: string;
}
