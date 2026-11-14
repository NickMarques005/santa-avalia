import type { Placement } from "@floating-ui/react";
import type { RefObject } from "react";
import type { IconType } from "react-icons";

export interface HeaderSearchItem {
  id: string;
  to: string;
  name: string;
  meta?: string | null;
  imageUrl?: string | null;
  /** Ícone do avatar quando não há imagem. */
  icon: IconType;
}

export interface HeaderSearchGroup {
  key: string;
  title: string;
  items: HeaderSearchItem[];
}

export interface HeaderSearchPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  placement?: Placement;
  /** Texto digitado (controlado por quem chama). */
  value: string;
  onChange: (value: string) => void;
  /** Termo já com debounce — o que a query realmente buscou. */
  query: string;
  minChars: number;
  groups: HeaderSearchGroup[];
  isFetching: boolean;
  isError: boolean;
  onRetry?: () => void;
  /** Ex.: "Buscar eventos e projetos". */
  placeholder: string;
  /** Descrição do estado inicial: o que dá para encontrar. */
  idleDescription: string;
  /** O campo fica fora do popover (ex.: input da sidebar expandida) — aqui só os resultados. */
  hideInput?: boolean;
}
