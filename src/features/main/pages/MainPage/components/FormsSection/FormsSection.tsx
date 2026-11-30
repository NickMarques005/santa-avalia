import { CSSProperties, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuMinus, LuPlus } from "react-icons/lu";
import styles from "./FormsSection.module.scss";
import { FormsSectionProps } from "./types";
import { FORM_FEATURES } from "./constants/formFeatures";
import { FormFeatureId, PREVIEW_SLOTS, toSlotProps } from "../../constants/previewSlots";
import SectionTitle from "../SectionTitle";
import PreviewSlot from "../PreviewSlot";
import TitleCheck from "./components/TitleCheck";
import { useReveal } from "../../hooks/useReveal";

const triggerId = (id: string) => `forms-feature-trigger-${id}`;
const bodyId = (id: string) => `forms-feature-body-${id}`;

const FormsSection = ({ id }: FormsSectionProps) => {
  // Sempre há um item aberto: clicar no aberto não fecha (mesma regra do accordion antigo)
  const reveal = useReveal();
  const [openId, setOpenId] = useState<FormFeatureId>(FORM_FEATURES[0].id);

  return (
    <section {...reveal} id={id} className={styles.section} aria-labelledby="forms-title">
      <div className={styles.header}>
        <SectionTitle
          id="forms-title"
          lead="Formulários feitos"
          highlight="para avaliar."
          reveal="import"
          adornment={<TitleCheck />}
        />
        <p className={styles.subtitle}>
          Critérios, pesos e rubricas no mesmo lugar, com a nota calculada para você.
        </p>
      </div>

      <div className={styles.stage}>
        <div className={styles.accordion}>
          {FORM_FEATURES.map((feature, index) => {
            const isOpen = feature.id === openId;
            const Icon = isOpen ? LuMinus : LuPlus;

            return (
              <div
                key={feature.id}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                style={{ "--i": index } as CSSProperties}
              >
                <h3 className={styles.itemHeading}>
                  <button
                    type="button"
                    id={triggerId(feature.id)}
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={bodyId(feature.id)}
                    onClick={() => setOpenId(feature.id)}
                  >
                    <span className={styles.itemTitle}>{feature.title}</span>
                    <Icon className={styles.itemIcon} aria-hidden />
                  </button>
                </h3>

                {/* overflow: hidden no wrapper + height: auto animado, como no accordion antigo */}
                <motion.div
                  id={bodyId(feature.id)}
                  role="region"
                  aria-labelledby={triggerId(feature.id)}
                  aria-hidden={!isOpen}
                  className={styles.body}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{
                    height: { duration: 0.38, ease: [0.4, 0, 0.2, 1] },
                    opacity: { duration: isOpen ? 0.28 : 0.18, delay: isOpen ? 0.08 : 0 },
                  }}
                >
                  <p className={styles.bodyText}>{feature.description}</p>
                </motion.div>
              </div>
            );
          })}
        </div>

        <div className={styles.slotCol}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={openId}
              className={styles.slotFrame}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <PreviewSlot {...toSlotProps(PREVIEW_SLOTS.forms[openId])} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default FormsSection;
