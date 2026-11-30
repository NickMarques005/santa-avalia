import { useAppLoading } from "@/app/contexts/global/ui/AppLoadingContext";
import { useCallback } from "react";
import { useProgressSimulation } from "../ui/progress-bar/useProgressSimulation";
import AnimationHelpers from "@/shared/utils/ui/animations/lottieAnimationHelpers";
import LottieAnimation from "@/shared/components/media/lottie";

export const useAnimatedLoading = () => {
  const { showLoading, hideLoading, updateProgress } = useAppLoading();
  const progressSimulation = useProgressSimulation();

  // Form submit com progresso simulado
  const showFormSubmitLoading = useCallback(
    (message?: string, simulateProgress = true) => {
      const config = AnimationHelpers.formSubmitLoading(message);

      showLoading({
        message: config.message,
        loadingContent: (
          <LottieAnimation
            animationData={config.lottieConfig.animationData}
            width={config.lottieConfig.width}
            height={config.lottieConfig.height}
            loop={config.lottieConfig.loop}
          />
        ),
        timeout: config.timeout,
        showProgress: simulateProgress,
        progressConfig: {
          animated: true,
          showPercentage: true,
        },
      });

      // Simula progresso se habilitado
      if (simulateProgress) {
        progressSimulation.start({
          duration: 3000, // 3 segundos
          easing: 'ease-out',
          onUpdate: (progress) => {
            updateProgress(progress);
          },
        });
      }
    },
    [showLoading, updateProgress, progressSimulation]
  );

  // Cleanup ao esconder loading
  const hideLoadingWithCleanup = useCallback(() => {
    progressSimulation.stop();
    hideLoading();
  }, [hideLoading, progressSimulation]);

  return {
    showFormSubmitLoading,
    hideLoading: hideLoadingWithCleanup,
    updateProgress,
  };
};
