export interface DesktopSimpleHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  /** Conteúdo inline ao lado do título (ex.: HelpButton). */
  titleAddon?: React.ReactNode;
}