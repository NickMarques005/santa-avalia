export interface SectionViewAllLinkProps {
  label?: string;
  // Navegação interna; sem `to`, o componente vira um botão que dispara `onClick`
  to?: string;
  onClick?: () => void;
  ariaLabel?: string;
}
