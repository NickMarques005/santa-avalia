export interface ThemeSidebarHeaderProps {
  onClose: () => void;
  // Linha própria embaixo, dentro do header, no canto inferior direito (ex.: avatares de quem também está no painel)
  presence?: React.ReactNode;
}