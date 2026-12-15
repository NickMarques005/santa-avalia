import { CSSProperties } from "react";
import { LuCheck, LuGrip } from "react-icons/lu";
import { MdTitle } from "react-icons/md";
import styles from "./CollaborationScene.module.scss";
import PresenceCursor from "./components/PresenceCursor";
import PresenceBadge from "./components/PresenceBadge";
import QuestionCard from "../../components/QuestionCard";
import InitialsAvatar from "../../../../../InitialsAvatar";
import {
  BUILDER_QUESTIONS_MOCK,
  COLLABORATION_MOCK,
} from "../../../../constants/formsIllustrationMocks";

const { editors, editingNow, section, dropzone, dragged, dropped, toast } =
  COLLABORATION_MOCK;
const [methodology, innovation, presentation] = BUILDER_QUESTIONS_MOCK;
const ANA = editors[1];
const MARCOS = editors[2];
const MARCOS_COLOR = MARCOS.color;

// Colaboração: quem está no form na barra, o Marcos arrastando "Texto curto"
// até a área de soltar e soltando (a questão nova entra no lugar, já com ele
// editando), a Ana editando Inovação e o aviso de salvamento. Quem edita uma
// questão aparece no badge do canto do card, como no builder (lá não há
// cursor de quem edita); só o arraste mostra cursor
const CollaborationScene = () => (
  <>
    <div className={styles.presence}>
      <span className={styles.avatars}>
        {editors.map((editor) => (
          <InitialsAvatar
            key={editor.name}
            name={editor.name}
            color={editor.color}
            size={56}
            className={styles.avatar}
          />
        ))}
      </span>
      <span className={styles.presenceDivider} />
      <span className={styles.editingNow}>{editingNow}</span>
    </div>

    {/* Recorte do painel: a coluna some na borda de baixo */}
    <div className={styles.clip}>
      <div className={styles.column}>
        <div className={styles.section}>
          <span className={styles.sectionTitle}>{section.title}</span>
          <span className={styles.sectionLabel}>{section.label}</span>
        </div>
        <QuestionCard question={methodology} compact />
        <div className={styles.dropSlot}>
          <div className={styles.dropzone}>
            <span className={styles.dropzoneText}>{dropzone}</span>
          </div>
          <QuestionCard question={dropped} compact className={styles.dropped}>
            <PresenceBadge name={MARCOS.name} color={MARCOS.color} className={styles.marcosBadge} />
          </QuestionCard>
        </div>
        <QuestionCard
          question={innovation}
          compact
          className={styles.typing}
          nameSuffix={<span className={styles.caret} />}
        >
          <PresenceBadge name={ANA.name} color={ANA.color} className={styles.anaBadge} />
        </QuestionCard>
        <QuestionCard question={presentation} compact />
      </div>
    </div>

    {/* Chip, cursor e etiqueta do Marcos se movem juntos e somem ao soltar */}
    <div
      className={styles.drag}
      style={{ "--cursor": MARCOS_COLOR } as CSSProperties}
    >
      <span className={styles.chip}>
        <LuGrip className={styles.chipGrip} />
        <MdTitle className={styles.chipIcon} />
        {dragged.label}
      </span>
      <PresenceCursor className={styles.cursor} />
      <span className={styles.cursorLabel}>{dragged.by}</span>
    </div>

    <div className={styles.toast}>
      <InitialsAvatar
        name={toast.by}
        color={MARCOS_COLOR}
        size={62}
        className={styles.toastAvatar}
      />
      <span className={styles.toastBody}>
        <span className={styles.toastMessage}>{toast.message}</span>
        <span className={styles.toastStatus}>
          <span className={styles.toastCheck}>
            <LuCheck />
          </span>
          {toast.status}
        </span>
      </span>
      <span className={styles.toastDivider} />
      <span className={styles.toastTime}>{toast.time}</span>
    </div>
  </>
);

export default CollaborationScene;
