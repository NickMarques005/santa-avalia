export interface StatCardProps {
  title: string;
  value: string | number;
  icon?: string; // nome do BaseIcon
  onClick?: () => void;
  onViewMore?: () => void; // ação do botão de ver mais (seta)
  subtitle?: string; // linha menor acima do value (opcional)
  comment?: string; // comentário/tooltip abaixo do value
}