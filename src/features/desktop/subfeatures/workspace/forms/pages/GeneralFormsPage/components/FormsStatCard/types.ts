import { IconType } from "react-icons";

export interface FormsStatCardProps {
  title: string;
  value: string | number;
  icon?: IconType;
  onClick?: () => void;
  onViewMore?: () => void; // ação do botão de ver mais (seta)
  subtitle?: string; // linha menor acima do value (opcional)
  comment?: string; // comentário/tooltip abaixo do value
}