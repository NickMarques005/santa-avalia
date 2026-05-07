import { useState } from "react";
import styles from "./FaqAccordion.module.scss";
import { HelpFaqItem } from "@/shared/types/features/help/help-faq.types";
import { LuChevronDown, LuChevronUp, LuExternalLink } from "react-icons/lu";

interface FaqAccordionProps {
  items: HelpFaqItem[];
}

const FaqAccordion = ({ items }: FaqAccordionProps) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };
  return (
    <div className={styles.list}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`${styles.item} ${isOpen ? styles.open : ""}`}
          >
            <button
              className={styles.trigger}
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
            >
              <span className={styles.question}>{item.question}</span>
              {isOpen ? (
                <LuChevronUp color="currentColor" />
              ) : (
                <LuChevronDown color="currentColor" />
              )}
            </button>

            {isOpen && (
              <div className={styles.body}>
                <p className={styles.answer}>{item.answer}</p>
                {item.docLink && (
                  <a
                    href={item.docLink}
                    className={styles.docLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LuExternalLink color={"currentColor"} size={13} />
                    Ver na documentação
                  </a>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FaqAccordion;
