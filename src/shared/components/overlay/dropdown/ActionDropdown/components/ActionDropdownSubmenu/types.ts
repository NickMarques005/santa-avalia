import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export interface ActionDropdownSubmenuProps<T extends string> {
  ref?: React.RefObject<HTMLDivElement>;
  options: ActionDropdownOption<T>[];
  onSelect: (value: T, metadata?: Record<string, unknown>) => void;
  parentRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
  // Avisa o `ActionDropdown` pai de que lado o submenu de fato abriu — só
  // conhecido depois de medir o próprio submenu (`useSubmenuPosition`), o
  // pai precisa disso pra escolher chevron esquerdo/direito e posicionar o
  // indicador no canto correto da opção.
  onPositionChange?: (openLeft: boolean) => void;
}