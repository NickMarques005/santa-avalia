import { DefaultComponentSizeDefinitions } from "./size.types";
import { DefaultComponentVariant } from "./variant.types";

/**
 * Props base compartilhadas entre componentes
 */
export interface DefaultComponentProps {
  variant?: DefaultComponentVariant;
  size?: DefaultComponentSizeDefinitions;
  className?: string;
  disabled?: boolean;
  style?: React.CSSProperties;
}