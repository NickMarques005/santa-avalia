import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import SkeletonSection from "@/shared/components/feedback/skeleton/section/SkeletonSection";
import SkeletonTextBlock from "@/shared/components/feedback/skeleton/text/SkeletonTextBlock";
import styles from "./SkeletonSettingsPage.module.scss";

// Fallback de Suspense pras páginas de Settings (SettingsStructure) — básico
// de propósito: no nível do lazy import ainda não se sabe qual página de
// settings está carregando, então não dá (nem faz sentido) simular título ou
// campos específicos, só a forma genérica (título + um par de seções).
const SkeletonSettingsPage = () => (
  <SettingsMainContainer>
    <div className={styles.titleBlock} aria-hidden>
      <SkeletonBox height={22} width="35%" radius="6px" />
      <SkeletonBox height={13} width="55%" radius="6px" animationDelay="0.05s" />
    </div>

    <div className={styles.sections} aria-hidden>
      <SkeletonSection titleWidth="140px">
        <SkeletonTextBlock lines={3} />
      </SkeletonSection>

      <SkeletonSection titleWidth="110px">
        <SkeletonTextBlock lines={2} />
      </SkeletonSection>
    </div>
  </SettingsMainContainer>
);

export default SkeletonSettingsPage;
