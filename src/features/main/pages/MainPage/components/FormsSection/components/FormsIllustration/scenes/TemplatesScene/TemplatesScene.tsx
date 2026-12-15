import { CSSProperties } from "react";
import {
  LuArrowRightLeft,
  LuCheck,
  LuLayers,
  LuPlus,
  LuSearch,
} from "react-icons/lu";
import { TbFileImport } from "react-icons/tb";
import styles from "./TemplatesScene.module.scss";
import { TEMPLATES_MOCK } from "../../../../constants/formsIllustrationMocks";

const { title, importLabel, search, badge, cards, menu } = TEMPLATES_MOCK;

const SCALE = Array.from({ length: 11 }, (_, index) => index);

// Templates: a grade de templates (a toolbar lateral sai), o card "Feira de
// Ciências" selecionado e o popover com "Adicionar ao formulário" em hover,
// abaixo do card para não cobrir nenhum título
const TemplatesScene = () => (
  <>
    <span className={styles.heading}>{title}</span>
    <span className={styles.import}>
      <TbFileImport />
      {importLabel}
    </span>
    <span className={styles.search}>
      <LuSearch />
      {search}
    </span>

    {/* Recorte do painel: a 2ª linha some na borda de baixo */}
    <div className={styles.clip}>
      <div className={styles.grid}>
        {cards.map((card, index) => (
          <div
            key={card.name}
            className={`${styles.card} ${card.selected ? styles.selected : ""}`}
            style={{ "--i": index } as CSSProperties}
          >
            {/* Miniatura do form: faixa vermelha, título, linhas e escala 0–10 */}
            <span className={styles.preview}>
              <span className={styles.sheet}>
                <span className={styles.sheetPill} />
                <span className={styles.sheetLine} />
                <span
                  className={`${styles.sheetLine} ${styles.sheetLineShort}`}
                />
                <span className={styles.sheetScale}>
                  {SCALE.map((value) => (
                    <span key={value}>{value}</span>
                  ))}
                </span>
              </span>
              {card.selected && (
                <span className={styles.check}>
                  <LuCheck />
                </span>
              )}
            </span>
            <span className={styles.cardName}>{card.name}</span>
            <span className={styles.badge}>{badge}</span>
            <span className={styles.meta}>
              <LuLayers />
              {card.meta}
            </span>
          </div>
        ))}
      </div>
    </div>

    <div className={styles.popover}>
      <span className={`${styles.popoverItem} ${styles.popoverItemHover}`}>
        <LuPlus />
        {menu.add}
      </span>
      <span className={styles.popoverItem}>
        <LuArrowRightLeft />
        {menu.replace}
      </span>
      <span className={styles.popoverMeta}>{menu.meta}</span>
    </div>
  </>
);

export default TemplatesScene;
