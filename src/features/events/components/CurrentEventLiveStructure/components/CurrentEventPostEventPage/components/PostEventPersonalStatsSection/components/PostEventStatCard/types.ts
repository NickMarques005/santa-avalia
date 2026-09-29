import { IconType } from "react-icons";

export interface PostEventStatCardProps {
  icon: IconType;
  label: string;
  // Valor principal, em destaque
  value: string | number;
  // Valor secundário exibido menor ao lado do principal (ex: "/ 9")
  valueUnit?: string;
  // Texto secundário abaixo do valor (ex: "Você avaliou 3 de 9 projetos")
  description?: string;
  className?: string;
}
