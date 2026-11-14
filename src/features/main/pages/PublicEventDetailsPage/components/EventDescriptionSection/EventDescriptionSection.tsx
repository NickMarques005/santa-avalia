import React from "react";
import styles from "./EventDescriptionSection.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import { EventDescriptionSectionProps } from "./types";
import sectionStyles from "../../../../styles/section-header.module.scss";
import { LuInfo } from "react-icons/lu";

type Block = { type: "p"; text: string } | { type: "ul"; items: string[] };

const BULLET = /^\s*(?:[•\-*–]|\d+[.)])\s+/;
const SENTENCE_END = /[.!?:;]$/;

// Descrições chegam como texto puro, muitas vezes com quebra de linha "manual" no meio
// da frase. Linha que não fecha frase continua o parágrafo; linhas com marcador viram lista.
const parseDescription = (description: string): Block[] => {
  const blocks: Block[] = [];
  let paragraphOpen = false;

  for (const raw of description.split("\n")) {
    const line = raw.trim();
    const last = blocks[blocks.length - 1];

    if (!line) {
      paragraphOpen = false;
      continue;
    }

    if (BULLET.test(line)) {
      const item = line.replace(BULLET, "");
      if (last?.type === "ul") last.items.push(item);
      else blocks.push({ type: "ul", items: [item] });
      paragraphOpen = false;
      continue;
    }

    if (paragraphOpen && last?.type === "p") last.text += ` ${line}`;
    else blocks.push({ type: "p", text: line });
    paragraphOpen = !SENTENCE_END.test(line);
  }

  return blocks;
};

const EventDescriptionSection: React.FC<EventDescriptionSectionProps> = ({ description }) => {
  const blocks = description ? parseDescription(description) : [];

  return (
    <MidSection
      title="Sobre o Evento"
      className={sectionStyles.customSection}
      headerClassName={sectionStyles.customHeader}
    >
      <div className={styles.descriptionContainer}>
        {blocks.length > 0 ? (
          <div className={styles.descriptionBody}>
            {blocks.map((block, i) =>
              block.type === "ul" ? (
                <ul key={i} className={styles.list}>
                  {block.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p key={i} className={styles.paragraph}>
                  {block.text}
                </p>
              ),
            )}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <LuInfo size={20} color="currentColor" />
            <span>Nenhuma descrição disponível para este evento.</span>
          </div>
        )}
      </div>
    </MidSection>
  );
};

export default EventDescriptionSection;
