import React, { Suspense, useRef } from "react";
import { Outlet, useMatch } from "react-router-dom";
import { motion, useMotionValue, useTransform, useSpring, MotionValue } from "framer-motion";
import styles from "./CurrentEventEditStructure.module.scss";
import clsx from "clsx";
import ScreenBackdrop from "@/shared/components/composition/screen/ScreenFrame/ScreenBackdrop";
import ScreenPanel from "@/shared/components/composition/screen/ScreenFrame/ScreenPanel";
import ScreenBody from "@/shared/components/composition/screen/ScreenFrame/ScreenBody";
import {
  ScreenSidePanelProvider,
  useScreenSidePanel,
} from "@/shared/components/composition/screen/ScreenSidePanel";
import EditEventPageSkeleton from "../EditEventPageSkeleton";
import EditEventGeneralSkeleton from "../../pages/edit/EditEventGeneralPage/components/EditEventGeneralSkeleton";
import CurrentEventEditNotFoundFallback from "../CurrentEventEditFallback";
import useMinimumDurationLoading from "@/shared/hooks/loading/useMinimumDurationLoading";
import { CurrentEventEditStructureProps } from "./types";
import CurrentEventEditHeader from "../CurrentEventEditHeader";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import MobileCurrentEventEditHeader from "../CurrentEventEditHeader/components/MobileCurrentEventEditHeader";
import {
  DEFAULT_DESKTOP_HEADER_COLLAPSED_HEIGHT,
  DEFAULT_DESKTOP_HEADER_EXPANDED_HEIGHT,
  DEFAULT_LAPTOP_HEADER_EXPANDED_HEIGHT,
} from "../CurrentEventEditHeader/hooks/useCurrentEventHeaderAnimation";
import {
  TABLET_HEADER_COLLAPSED_HEIGHT,
  TABLET_HEADER_EXPANDED_HEIGHT,
  MOBILE_HEADER_COLLAPSED_HEIGHT,
  MOBILE_HEADER_EXPANDED_HEIGHT,
} from "../CurrentEventEditHeader/hooks/useMobileCurrentEventHeaderAnimation";
import { EditEventProviderGroup } from "../../contexts/edit/EditEventProviderGroup";
import CurrentEventEditPanelsGroup from "../CurrentEventEditPanelsGroup";
import { useAppLayoutConfig, useCustomLayoutConfig } from "@/features/app/hooks/useAppLayoutConfig";
import { useCurrentEditEvent } from "../../contexts/edit/CurrentEditEventContext";
import { useCurrentEventActions } from "../../hooks/useCurrentEventActions";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";

// motion() sobre o próprio elemento renderizado pelo ScreenBackdrop —
// ScreenBackdrop já é um <section>, então envolvemos com motion(ScreenBackdrop)
// em vez de recriar um <motion.section> paralelo com as mesmas classes.
const MotionScreenBackdrop = motion.create(ScreenBackdrop);

interface CurrentEventEditContentSectionProps {
  paddingSpring: MotionValue<number>;
  content: React.ReactNode;
}

// Precisa ser um componente à parte: `widthSpring` vem do
// ScreenSidePanelProvider que o componente pai renderiza ao redor dele —
// um componente não consegue ler via useContext um provider que ele mesmo
// está montando no mesmo render.
const CurrentEventEditContentSection: React.FC<
  CurrentEventEditContentSectionProps
> = ({ paddingSpring, content }) => {
  const { widthSpring } = useScreenSidePanel();
  // Vai como variável CSS (somada ao padding responsivo no .backdrop), não como paddingRight inline.
  const sidePanelWidth = useTransform(widthSpring, (px) => `${px}px`);

  return (
    <MotionScreenBackdrop
      className={clsx(styles.contentSection)}
      style={
        {
          paddingTop: paddingSpring,
          "--side-panel-width": sidePanelWidth,
        } as React.ComponentProps<typeof MotionScreenBackdrop>["style"]
      }
    >
      <ScreenPanel>
        <ScreenBody>{content}</ScreenBody>
      </ScreenPanel>
    </MotionScreenBackdrop>
  );
};

const CurrentEventEditStructure: React.FC<CurrentEventEditStructureProps> = ({
  children,
}) => {
  const { isTabletDown, isLaptopLargeDown, isMobileLargeDown } = useResponsive();
  const PAGE_GAP = isTabletDown ? 0 : 20;
  const CUSTOM_DESKTOP_HEADER_HEIGHT = isLaptopLargeDown
    ? DEFAULT_LAPTOP_HEADER_EXPANDED_HEIGHT
    : DEFAULT_DESKTOP_HEADER_EXPANDED_HEIGHT;

  useCustomLayoutConfig({ hideMobileHeader: true });
  const { openMobileMenu } = useAppLayoutConfig();

  // 3 tiers: desktop > tablet (isTabletDown) > mobile (isMobileLargeDown,
  // dentro do range de isTabletDown) — sincronizado com o que
  // MobileCurrentEventEditHeader usa internamente pra header/imageSize.
  const collapsedHeight = isMobileLargeDown
    ? MOBILE_HEADER_COLLAPSED_HEIGHT
    : isTabletDown
      ? TABLET_HEADER_COLLAPSED_HEIGHT
      : DEFAULT_DESKTOP_HEADER_COLLAPSED_HEIGHT;
  const expandedHeight = isMobileLargeDown
    ? MOBILE_HEADER_EXPANDED_HEIGHT
    : isTabletDown
      ? TABLET_HEADER_EXPANDED_HEIGHT
      : CUSTOM_DESKTOP_HEADER_HEIGHT;

  const pageRef = useRef<HTMLDivElement | null>(null);
  const progressMotion = useMotionValue(0);
  const paddingRange = useTransform(
    progressMotion,
    [0, 1],
    [collapsedHeight + PAGE_GAP, expandedHeight + PAGE_GAP],
  );
  const paddingSpring = useSpring(paddingRange, {
    stiffness: 170,
    damping: 26,
  });

  const { isLoading: rawLoading, error, currentEvent } = useCurrentEditEvent();
  const isLoading = useMinimumDurationLoading(rawLoading, 500);

  const { handleVisualize, handleShare, handleHeaderMoreAction } =
    useCurrentEventActions({
      eventId: currentEvent?.event?.id,
      eventName: currentEvent?.event?.name,
      eventShortDescription: currentEvent?.event?.shortDescription,
      eventSlug: currentEvent?.event?.slug,
      eventIsPublished: currentEvent?.event?.isPublished,
    });

  // A raiz redireciona para a Geral, então as duas usam o skeleton dela; as demais abas, o padrão.
  const isGeneralMatch = useMatch(CompleteCurrentEventEditPaths.GENERAL);
  const isRootMatch = useMatch(CompleteCurrentEventEditPaths.ROOT);
  const pageSkeleton =
    isGeneralMatch || isRootMatch ? <EditEventGeneralSkeleton /> : <EditEventPageSkeleton />;

  const renderContent = () => {
    if (isLoading) return pageSkeleton;

    if (error) {
      return (
        <div className={styles.fallbackContent}>
          <CurrentEventEditNotFoundFallback />
        </div>
      );
    }

    return (
      children ?? (
        <Suspense fallback={pageSkeleton}>
          <Outlet />
        </Suspense>
      )
    );
  };

  return (
    <EditEventProviderGroup>
      <ScreenSidePanelProvider topOffset={paddingSpring}>
        <div className={styles.page} ref={pageRef}>
          {isTabletDown ? (
            <MobileCurrentEventEditHeader
              isLoading={isLoading}
              notFound={!!error && !isLoading}
              currentEvent={currentEvent}
              progressMotion={progressMotion}
              backTo={CompleteDesktopPaths.WORKSPACE_MY_EVENTS}
              onOpenAppMenu={openMobileMenu}
              onVisualize={handleVisualize}
              onShare={handleShare}
              onMoreAction={handleHeaderMoreAction}
            />
          ) : (
            <CurrentEventEditHeader
              isLoading={isLoading}
              wrapperRef={pageRef}
              progressMotion={progressMotion}
              currentEvent={currentEvent}
              notFound={!!error && !isLoading}
              height={expandedHeight}
              onVisualize={handleVisualize}
              onShare={handleShare}
              onMoreAction={handleHeaderMoreAction}
            />
          )}
          <CurrentEventEditContentSection
            paddingSpring={paddingSpring}
            content={renderContent()}
          />

          <CurrentEventEditPanelsGroup />
        </div>
      </ScreenSidePanelProvider>
    </EditEventProviderGroup>
  );
};

export default CurrentEventEditStructure;
