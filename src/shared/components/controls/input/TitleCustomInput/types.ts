export type TitleCustomInputProps  = {
  value: string;
  minWidth?: number | string;
  maxWidth?: number | string;
  accentColor?: string;
  className?: string;
  inputClassName?: string;
  containerStyle?: React.CSSProperties;
  // Fica no canto inferior direito do campo e acompanha a largura dele (ex.: avatares de quem está editando)
  adornment?: React.ReactNode;
};
