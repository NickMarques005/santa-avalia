import { CSSProperties } from "react";
import { LuFileText, LuHistory, LuLayoutTemplate, LuSend } from "react-icons/lu";
import { TbFileImport, TbLayoutList, TbPhoto, TbPlus, TbSearch, TbVideo } from "react-icons/tb";
import { MdTitle } from "react-icons/md";
import styles from "./BuilderFrame.module.scss";
import images from "@/shared/utils/ui/images/images";
import { BUILDER_FRAME_MOCK, BuilderTabId } from "../../../../constants/formsIllustrationMocks";

const TAB_ICONS: Record<BuilderTabId, typeof LuFileText> = {
  form: LuFileText,
  templates: LuLayoutTemplate,
  recent: LuHistory,
};

// Mesmos ícones da toolbar do builder (FormToolbarActionsProvider)
const TOOLS = [TbSearch, TbPlus, TbFileImport, MdTitle, TbPhoto, TbVideo, TbLayoutList];

// Painel do builder: barra (ícone, título, abas, Publicar cortado na borda) e
// toolbar lateral. Fica montado entre as abas: o indicador desliza até a aba
// ativa e a toolbar só aparece na aba Formulário
const BuilderFrame = ({ activeTab }: { activeTab: BuilderTabId }) => (
  <div className={styles.panel}>
    <img className={styles.formIcon} src={images.form_images.logo.santaavalia_form_icon_default} alt="" />
    <span className={styles.title}>{BUILDER_FRAME_MOCK.title}</span>
    <span className={styles.publish}>
      <LuSend />
      {BUILDER_FRAME_MOCK.publish}
    </span>

    <div className={styles.tabs}>
      <span
        className={styles.indicator}
        style={{ "--tab": BUILDER_FRAME_MOCK.tabs.findIndex((tab) => tab.id === activeTab) } as CSSProperties}
      />
      {BUILDER_FRAME_MOCK.tabs.map((tab) => {
        const Icon = TAB_ICONS[tab.id];
        return (
          <span key={tab.id} className={styles.tab} data-active={tab.id === activeTab}>
            <Icon />
            {tab.label}
          </span>
        );
      })}
    </div>

    <div className={styles.toolbar} data-hidden={activeTab !== "form"}>
      {TOOLS.map((Icon, index) => (
        <span key={index} className={styles.tool}>
          <Icon />
        </span>
      ))}
    </div>
  </div>
);

export default BuilderFrame;
