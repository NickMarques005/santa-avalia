import { useState } from 'react';
import styles from './FormBuilderAdvantagesSection.module.scss';
import { motion, AnimatePresence } from 'framer-motion';
import { LuPlus, LuChartBar, LuClipboard, LuLayoutTemplate, LuUsers } from 'react-icons/lu';
import { IconType } from 'react-icons';

interface Advantage {
  id: string;
  icon: IconType;
  title: string;
  description: string;
  mediaSrc?: string;
  mediaAlt?: string;
}
const advantages: Advantage[] = [{
  id: 'editing',
  icon: LuClipboard,
  title: 'Edição avançada e produtiva',
  description: 'Clipboard inteligente, seleção múltipla e atalhos de teclado para duplicar, mover e reorganizar questões sem esforço.',
  mediaSrc: '',
  mediaAlt: 'Edição avançada de questões'
}, {
  id: 'scoring',
  icon: LuChartBar,
  title: 'Pesos, rubricas e nota automática',
  description: 'Defina pesos por critério e crie rubricas com níveis de desempenho. A nota final é calculada e exibida em tempo real.',
  mediaSrc: '',
  mediaAlt: 'Sistema de pontuação com rubricas'
}, {
  id: 'collaboration',
  icon: LuUsers,
  title: 'Colaboração em tempo real',
  description: 'Edite formulários com outros professores simultaneamente — conflitos resolvidos automaticamente via CRDT.',
  mediaSrc: '',
  mediaAlt: 'Colaboração em tempo real'
}, {
  id: 'templates',
  icon: LuLayoutTemplate,
  title: 'Templates e reaproveitamento',
  description: 'Salve formulários como templates reutilizáveis. Aplique em segundos e mantenha padronização entre disciplinas e semestres.',
  mediaSrc: '',
  mediaAlt: 'Sistema de templates'
}];

// Accordion body animado inteiramente via Framer Motion
// overflow: hidden no wrapper + height: auto no inner = sem reflow
const AccordionBody = ({
  isOpen,
  description,
  mediaSrc,
  mediaAlt
}: {
  isOpen: boolean;
  description: string;
  mediaSrc?: string;
  mediaAlt?: string;
}) => {
  return <motion.div className={styles.accordionBody} initial={false} animate={{
    height: isOpen ? 'auto' : 0,
    opacity: isOpen ? 1 : 0
  }} transition={{
    height: {
      duration: 0.38,
      ease: [0.4, 0, 0.2, 1]
    },
    opacity: {
      duration: isOpen ? 0.28 : 0.18,
      ease: 'easeInOut',
      delay: isOpen ? 0.08 : 0
    }
  }}>
    <div className={styles.accordionBodyInner}>
      <p className={styles.accordionText}>{description}</p>
      {mediaSrc && <img className={styles.accordionInlineImage} src={mediaSrc} alt={mediaAlt} />}
    </div>
  </motion.div>;
};

const FormBuilderAdvantagesSection = () => {
  const [openId, setOpenId] = useState<string>(advantages[0].id);
  const activeAdvantage = advantages.find(a => a.id === openId) ?? advantages[0];
  const toggle = (id: string) => {
    if (id !== openId) setOpenId(id);
  };
  return <motion.div className={styles.section} initial={{
    opacity: 0,
    y: 40
  }} whileInView={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.7,
    ease: 'easeOut'
  }} viewport={{
    once: true,
    margin: '-40px'
  }}>
    <div className={styles.sectionHeader}>
      <span className={styles.eyebrow}>Diferenciais</span>
      <h3 className={styles.sectionTitle}>Por que usar o Form Builder</h3>
    </div>

    <div className={styles.layout}>
      <div className={styles.accordionList}>
        {advantages.map(adv => {
          const isOpen = openId === adv.id;
          return <div key={adv.id} className={`${styles.accordionItem} ${isOpen ? styles.accordionItemOpen : ''}`}>
            <button className={styles.accordionTrigger} onClick={() => toggle(adv.id)} aria-expanded={isOpen}>
              <span className={styles.accordionTitle}>{adv.title}</span>
              <motion.span className={styles.accordionIcon} animate={{
                opacity: isOpen ? 0 : 1,
                rotate: isOpen ? 45 : 0
              }} transition={{
                duration: 0.25,
                ease: 'easeInOut'
              }}>
                <LuPlus size={20} />
              </motion.span>
            </button>

            <AccordionBody isOpen={isOpen} description={adv.description} mediaSrc={adv.mediaSrc} mediaAlt={adv.mediaAlt} />
          </div>;
        })}
      </div>

      <div className={styles.mediaPanel} aria-hidden>
        <AnimatePresence mode="wait">
          <motion.div key={activeAdvantage.id} className={styles.mediaPanelInner} initial={{
            opacity: 0,
            scale: 0.97,
            y: 8
          }} animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }} exit={{
            opacity: 0,
            scale: 0.97,
            y: -8
          }} transition={{
            duration: 0.3,
            ease: 'easeInOut'
          }}>
            <span className={styles.mediaPanelIcon}>
              {activeAdvantage.icon && <activeAdvantage.icon size={20} color="currentColor" />}
            </span>

            {activeAdvantage.mediaSrc && <img className={styles.mediaImage} src={activeAdvantage.mediaSrc} alt={activeAdvantage.mediaAlt} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  </motion.div>;
};

export default FormBuilderAdvantagesSection;