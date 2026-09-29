import React, { useRef } from "react";
import Tooltip from "@mui/material/Tooltip";
import { MuiTooltipProps } from "./types";

// MUI Tooltip clona o filho e injeta ref + handlers de hover/foco nele
// diretamente. Muitos componentes internos (react-pro-sidebar, cards
// customizados etc.) não repassam ref/props para o elemento DOM real,
// gerando o warning "children component is not forwarding its props
// correctly". Envolver o filho num <span display:contents> dá ao Tooltip
// um elemento nativo pra referenciar sem afetar o layout do conteúdo real.
//
// Só que um elemento display:contents não gera box própria, então
// getBoundingClientRect() nele retorna um rect zerado — é essa span (não
// o filho) que o Tooltip usa como anchorEl do Popper, então o tooltip
// acaba ancorado em (0,0), no canto superior esquerdo da página, em vez
// de em cima do elemento real. Como display:contents não remove o filho
// da árvore do DOM, resolvemos o anchor manualmente para o primeiro
// elemento filho real (que tem box e posição corretos).
const MuiTooltip: React.FC<MuiTooltipProps> = ({
  children,
  wrapperStyle,
  slotProps,
  ...tooltipProps
}) => {
  const wrapperRef = useRef<HTMLSpanElement>(null);

  return (
    <Tooltip
      {...tooltipProps}
      slotProps={{
        ...slotProps,
        popper: {
          anchorEl: () =>
            (wrapperRef.current?.firstElementChild ??
              wrapperRef.current) as HTMLElement,
          ...slotProps?.popper,
        },
      }}
    >
      <span
        ref={wrapperRef}
        style={{ display: "contents", ...wrapperStyle }}
      >
        {children}
      </span>
    </Tooltip>
  );
};

export default MuiTooltip;
