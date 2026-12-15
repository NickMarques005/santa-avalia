import { LuGripVertical, LuImage, LuLayoutGrid, LuPlus, LuRows3, LuSparkles, LuType } from "react-icons/lu";
import styles from "./BuildFormScene.module.scss";
import WorkflowPanel from "../../components/WorkflowPanel";
import WorkflowOverlay from "../../components/WorkflowOverlay";
import { BUILD_FORM_MOCK } from "../../../../constants/workflowIllustrationMocks";
import GrabCursor from "./components/GrabCursor";

const { title, section, scale, dropLabel, dragged } = BUILD_FORM_MOCK;

// Barra de blocos do construtor (texto, imagem, grade de opções, seção)
const TOOLS = [LuType, LuImage, LuLayoutGrid, LuRows3];
const SCALE = Array.from({ length: scale.max - scale.min + 1 }, (_, index) => scale.min + index);

// 03 · Montar formulário: o critério "Inovação" sendo arrastado para a área
// de soltar, abaixo do critério de escala que já está no formulário
const BuildFormScene = () => (
  <>
    <WorkflowPanel className={styles.panel}>
      <div className={styles.toolbar}>
        <span className={styles.addTool}>
          <LuPlus />
        </span>
        {TOOLS.map((Icon, index) => (
          <span key={index} className={styles.tool}>
            <Icon />
          </span>
        ))}
      </div>

      <div className={styles.canvas}>
        <div className={styles.header}>
          <LuSparkles className={styles.headerIcon} />
          <span className={styles.title}>{title}</span>
        </div>
        <span className={styles.section}>{section}</span>

        <div className={styles.question}>
          <span className={styles.questionName}>{scale.name}</span>
          <span className={`${styles.weight} ${styles.questionWeight}`}>peso {scale.weight}</span>
          <div className={styles.scale}>
            {SCALE.map((value) => (
              <span key={value} className={styles.scaleOption}>
                {value}
                <i className={styles.radio} />
              </span>
            ))}
          </div>
        </div>

        <div className={styles.dropZone}>
          <span className={styles.dropLabel}>{dropLabel}</span>
        </div>
      </div>
    </WorkflowPanel>

    {/* Card e cursor flutuam juntos */}
    <div className={styles.dragGroup}>
      <WorkflowOverlay className={styles.draggedCard}>
        <LuGripVertical className={styles.handle} />
        <span className={styles.draggedName}>{dragged.name}</span>
        <span className={`${styles.weight} ${styles.draggedWeight}`}>peso {dragged.weight}</span>
        <span className={styles.options}>
          {dragged.options.map((option) => (
            <span key={option} className={styles.option}>
              {option}
            </span>
          ))}
        </span>
      </WorkflowOverlay>
      <GrabCursor className={styles.cursor} />
    </div>
  </>
);

export default BuildFormScene;
