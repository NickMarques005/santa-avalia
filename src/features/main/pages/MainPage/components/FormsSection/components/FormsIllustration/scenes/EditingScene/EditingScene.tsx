import { Fragment } from "react";
import { LuCopy, LuCopyPlus, LuScissors, LuTrash2 } from "react-icons/lu";
import styles from "./EditingScene.module.scss";
import QuestionList from "../../components/QuestionList";
import { ContextMenuItemMock, EDITING_MOCK } from "../../../../constants/formsIllustrationMocks";

const { menu, shortcut } = EDITING_MOCK;

// Mesmos ícones do menu de clipboard do builder (CLIPBOARD_MENU_ICONS)
const MENU_ICONS: Record<ContextMenuItemMock["id"], typeof LuCopy> = {
  duplicate: LuCopyPlus,
  copy: LuCopy,
  cut: LuScissors,
  delete: LuTrash2,
};

// Edição: duas questões selecionadas, o menu de contexto da seleção múltipla
// (com "Duplicar (2)" em hover) e o atalho Ctrl + D
const EditingScene = () => (
  <>
    <div className={styles.questions}>
      <QuestionList />
    </div>

    <div className={styles.menu}>
      {menu.map((item) => {
        const Icon = MENU_ICONS[item.id];
        const isDelete = item.id === "delete";
        return (
          <Fragment key={item.id}>
            {isDelete && <span className={styles.menuDivider} />}
            <span
              className={`${styles.menuItem} ${item.id === "duplicate" ? styles.menuItemHover : ""} ${isDelete ? styles.menuItemDanger : ""}`}
            >
              <Icon className={styles.menuIcon} />
              <span className={styles.menuLabel}>{item.label}</span>
              <span className={styles.menuShortcut}>{item.shortcut}</span>
            </span>
          </Fragment>
        );
      })}
    </div>

    <div className={styles.shortcut}>
      {shortcut.keys.map((key, index) => (
        <Fragment key={key}>
          {index > 0 && <span className={styles.plus}>+</span>}
          <kbd className={styles.key}>{key}</kbd>
        </Fragment>
      ))}
      <span className={styles.shortcutDivider} />
      <span className={styles.shortcutLabel}>{shortcut.label}</span>
    </div>
  </>
);

export default EditingScene;
