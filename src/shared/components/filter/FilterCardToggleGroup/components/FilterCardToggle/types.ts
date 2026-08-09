import { FilterCardOption } from "@/shared/types/components/filter.types";
import { FilterCardTheme } from "../../types";

export interface FilterCardToggleProps<T extends string = string> {
  option: FilterCardOption<T>;
  isActive: boolean;
  count?: number;
  onClick: () => void;
  theme?: FilterCardTheme;
}
