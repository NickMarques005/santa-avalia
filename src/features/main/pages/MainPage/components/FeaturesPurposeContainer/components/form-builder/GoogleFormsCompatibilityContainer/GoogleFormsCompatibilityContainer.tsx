import styles from './GoogleFormsCompatibilityContainer.module.scss';
import { motion } from 'framer-motion';
import { LuCheck } from 'react-icons/lu';
import ExchangePillContainer from '../ExchangePillContainer';
import images from '@/shared/utils/ui/images/images';
import { useResponsive } from '@/app/contexts/global/ui/ResponsiveContext';
import CardPatternBackground from '../ExchangePillContainer/components/CardPatternBackground';

const badges = [
  'Importação personalizada de vários formulários',
  'Fácil exportação para trabalhar com Google Forms',
  'Estrutura e questões preservadas na importação',
];

const GoogleFormsCompatibilityContainer = () => {
  const { isTabletDown, isMobileLargeDown, isMobileDown } = useResponsive();
  const formIllustrationSrc = images.main_images.illustration.form_builder_compatibility_illustration;
  const exchangePillSize = isMobileDown ? 48 : isMobileLargeDown ? 56 : isTabletDown ? 64 : 92;

  return (
    <motion.div
      className={styles.container}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-40px' }}
    >
      <CardPatternBackground patternId="gfc" />

      <div className={styles.layout}>

        {/* ── coluna esquerda ── */}
        <div className={styles.leftCol}>

          {/* texto */}
          <div className={styles.textBlock}>
            <h5 className={styles.title}>
              Compatibilidade total com{' '}
              <span className={styles.titleAccent}>Google Forms</span>
            </h5>
            <p className={styles.description}>
              Importe formulários do Google Forms mantendo toda a estrutura e questões.
              Adicione critérios, pesos e rubricas — recursos que o Google Forms não oferece.
            </p>
          </div>

          {/* badge list */}
          <ul className={styles.badgeList} role="list">
            {badges.map((text) => (
              <li key={text} className={styles.badgeItem}>
                <span className={styles.badgeCheck} aria-hidden>
                  <LuCheck size={14} strokeWidth={3} />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <div className={styles.pillWrapper}>
            <ExchangePillContainer coinSize={exchangePillSize} />
          </div>

        </div>

        {/* ── coluna direita: slot para imagem ── */}
        <div className={styles.rightCol}>
          <div className={styles.imageSlot}>
            <img
              alt="Preview do formulário"
              src={formIllustrationSrc}
              className={styles.previewImage}
            />
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default GoogleFormsCompatibilityContainer;