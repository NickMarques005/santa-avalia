import { IconType } from "react-icons";
import {
  ComboBoxOption,
  DropdownSize,
} from "@/shared/types/components/dropdown.types";
import { DefaultRadius } from "@/shared/types/ui/radius.types";

export interface ComboBoxProps {
  options: ComboBoxOption[];
  placeholder?: string;
  // Ícone exibido antes do texto/busca — default LuFilter.
  icon?: IconType;
  onSearch?: (term: string) => void;
  initialSelected?: string[];
  allowMultiple?: boolean;
  dropdownMaxHeight?: number;
  onChange?: (selected: string[]) => void;
  size?: DropdownSize;
  radius?: DefaultRadius;
  disabled?: boolean;
  showHeader?: boolean;
  title?: string;
  labelText?: React.ReactNode;
  dropdownMaxWidth?: number;
  containerClassName?: string;
  toggleDropdownStyle?: React.CSSProperties;
  style?: React.CSSProperties;

  isLoading?: boolean;
  isFetchingNextPage?: boolean;
  hasNextPage?: boolean;
  onLoadMore?: () => void;
  loadingLabel?: string;
  loadingMoreLabel?: string;

  selectedLabels?: string[];
  // "count": o gatilho mostra só "N {resourceNamePlural}" (nomes ficam no title/dropdown) — para
  // espaços estreitos onde a lista de nomes não cabe.
  selectedDisplay?: "labels" | "count";
  resourceNameSingular?: string;
  resourceNamePlural?: string;

  totalOptionsCount?: number;
}