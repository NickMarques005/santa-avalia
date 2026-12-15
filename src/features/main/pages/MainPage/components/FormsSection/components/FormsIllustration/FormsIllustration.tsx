import ScaledStage from "../../../ScaledStage";
import styles from "./FormsIllustration.module.scss";
import { FormsIllustrationProps } from "./types";
import { FORMS_ILLUSTRATION_SIZE } from "./constants";
import BuilderFrame from "./components/BuilderFrame";
import { FORMS_SCENES } from "../../constants/formsScenes";
import { FormFeatureId } from "../../../../constants/previewSlots";

// Ilustração da seção de Formulários: a moldura do builder fica montada entre
// as abas (só a aba ativa da barra muda) e as cenas, todas montadas, trocam
// por crossfade. Cada cena repete a entrada quando volta a ficar ativa
const FormsIllustration = ({ activeId }: FormsIllustrationProps) => (
  <ScaledStage width={FORMS_ILLUSTRATION_SIZE.width} height={FORMS_ILLUSTRATION_SIZE.height}>
    <span className={styles.glow} />
    <span className={styles.lines} />
    <BuilderFrame activeTab={FORMS_SCENES[activeId].tab} />

    {(Object.keys(FORMS_SCENES) as FormFeatureId[]).map((id) => {
      const { Scene } = FORMS_SCENES[id];
      return (
        <div key={id} className={styles.scene} data-active={id === activeId}>
          <Scene />
        </div>
      );
    })}
  </ScaledStage>
);

export default FormsIllustration;
