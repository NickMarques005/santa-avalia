import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import SkeletonSection from "@/shared/components/feedback/skeleton/section/SkeletonSection";
import SkeletonTextBlock from "@/shared/components/feedback/skeleton/text/SkeletonTextBlock";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import styles from "./SkeletonDesktopPage.module.scss";

// Mesma proporção/estrutura do DesktopTopicHeader (altura, raio, breakpoints)
// mas como um bloco skeleton pulsante — sem gradiente e sem elementos
// internos, pra não simular conteúdo específico que a página real pode nem
// ter (título/ações variam muito de página pra página).
const SkeletonDesktopHeader = () => <div className={styles.header} aria-hidden />;

// Fallback de Suspense pra páginas do Desktop (DesktopLayout) — substitui o
// ContentLoader genérico por algo que já se parece com a página real: header
// no formato do DesktopTopicHeader + algumas seções/cards simulando conteúdo.
const SkeletonDesktopPage = () => {
  return (
    <ScreenFrame header={<SkeletonDesktopHeader />}>
      <div className={styles.body} aria-hidden>
        <div className={styles.sectionsRow}>
          <SkeletonSection titleWidth="130px">
            <SkeletonTextBlock lines={3} />
          </SkeletonSection>
          <SkeletonSection titleWidth="110px" showBadge>
            <SkeletonTextBlock lines={3} />
          </SkeletonSection>
        </div>

        <SkeletonCardGrid items={4} cardHeight={150} cardMinWidth={230} />

        <div className={styles.loaderRow}>
          <BaseLoader size={26} color="#a83246" />
        </div>
      </div>
    </ScreenFrame>
  );
};

export default SkeletonDesktopPage;
