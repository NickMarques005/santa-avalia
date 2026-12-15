import { LuCheck, LuFolder, LuPlus } from "react-icons/lu";
import styles from "./CreateProjectsScene.module.scss";
import WorkflowPanel from "../../components/WorkflowPanel";
import WorkflowOverlay from "../../components/WorkflowOverlay";
import InitialsAvatar from "../../../../../InitialsAvatar";
import { CREATE_PROJECTS_MOCK } from "../../../../constants/workflowIllustrationMocks";

const { title, count, action, rows, file } = CREATE_PROJECTS_MOCK;

// 02 · Cadastrar projetos: lista do evento com o projeto recém-importado no
// topo e o arquivo CSV de onde ele veio, saindo do painel
const CreateProjectsScene = () => (
  <>
    <WorkflowPanel className={styles.panel}>
      <div className={styles.header}>
        <LuFolder className={styles.headerIcon} />
        <span className={styles.title}>{title}</span>
        <span className={styles.count}>{count}</span>
      </div>
      <span className={styles.action}>
        <LuPlus />
        {action}
      </span>

      <div className={styles.rows}>
        {rows.map((row) => (
          <div key={row.name} className={`${styles.row} ${row.isNew ? styles.rowNew : ""}`}>
            <span className={styles.rowIcon}>
              <LuFolder />
            </span>
            <span className={styles.rowName}>{row.name}</span>
            {row.isNew && <span className={styles.newBadge}>Novo</span>}
            <span className={styles.team}>
              {row.team.map((member) => (
                <InitialsAvatar
                  key={member.name}
                  name={member.name}
                  color={member.color}
                  size={row.isNew ? 55 : 52}
                />
              ))}
            </span>
          </div>
        ))}
      </div>
    </WorkflowPanel>

    <WorkflowOverlay className={styles.fileChip}>
      <span className={styles.fileIcon}>CSV</span>
      <span className={styles.fileText}>
        <span className={styles.fileName}>{file.name}</span>
        <span className={styles.fileRows}>{file.rows} linhas</span>
      </span>
      <span className={styles.fileCheck}>
        <LuCheck />
      </span>
    </WorkflowOverlay>
  </>
);

export default CreateProjectsScene;
