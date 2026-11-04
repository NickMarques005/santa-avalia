import images from "@/shared/utils/ui/images/images";

/**
 * LOGO PADRÃO DOS RELATÓRIOS na prévia e nas telas — único lugar do front a editar para trocá-la. Vale quando o relatório
 * não tem logo própria (do evento ou da geração). É a logo da Santa Avalia (cavalo-marinho + documento).
 *
 * Os arquivos (PDF e Word) saem do backend com a mesma arte, embutida em `constants/defaultReportLogo.data.ts` lá — trocar
 * a logo padrão = trocar nos dois (PNG ou JPEG no backend; qualquer formato de imagem aqui).
 */
export const DEFAULT_REPORT_LOGO = images.generic_images.logo.santaavalia_icon_outline_red;
