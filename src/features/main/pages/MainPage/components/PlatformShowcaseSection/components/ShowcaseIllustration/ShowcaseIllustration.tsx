import ScaledStage from "../../../ScaledStage";
import { ShowcaseIllustrationProps } from "./types";
import { ILLUSTRATION_SIZE } from "./constants";

// Cena do Showcase num palco de 1500×600 (o 5:2 do slot de imagem que ela substitui).
// Decorativa: o texto da aba já descreve o recurso
const ShowcaseIllustration = ({ active, children }: ShowcaseIllustrationProps) => (
  <ScaledStage width={ILLUSTRATION_SIZE.width} height={ILLUSTRATION_SIZE.height} active={active}>
    {children}
  </ScaledStage>
);

export default ShowcaseIllustration;
