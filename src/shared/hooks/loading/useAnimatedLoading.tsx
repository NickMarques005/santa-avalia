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

  // File upload com progresso simulado
  const showFileUploadLoading = useCallback(
    (message?: string, simulateProgress = true) => {
      const config = AnimationHelpers.fileUploadLoading(message);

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

      if (simulateProgress) {
        progressSimulation.start({
          duration: 5000, // 5 segundos para upload
          easing: 'linear',
          onUpdate: (progress) => {
            updateProgress(progress);
          },
        });
      }
    },
    [showLoading, updateProgress, progressSimulation]
  );

  // Loading genérico (sem progresso por padrão)
  const showGenericLoading = useCallback(
    (message?: string) => {
      const config = AnimationHelpers.genericLoading(message);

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
        showProgress: false,
      });
    },
    [showLoading]
  );

  // Loading com progresso manual (para usar com useRealProgress)
  const showLoadingWithProgress = useCallback(
    (message?: string, config?: { animated?: boolean; showPercentage?: boolean }) => {
      const loadingConfig = AnimationHelpers.genericLoading(message);

      showLoading({
        message: loadingConfig.message,
        loadingContent: (
          <LottieAnimation
            animationData={loadingConfig.lottieConfig.animationData}
            width={loadingConfig.lottieConfig.width}
            height={loadingConfig.lottieConfig.height}
            loop={loadingConfig.lottieConfig.loop}
          />
        ),
        timeout: loadingConfig.timeout,
        showProgress: true,
        progressConfig: {
          animated: config?.animated ?? true,
          showPercentage: config?.showPercentage ?? true,
        },
      });
    },
    [showLoading]
  );

  // Cleanup ao esconder loading
  const hideLoadingWithCleanup = useCallback(() => {
    progressSimulation.stop();
    hideLoading();
  }, [hideLoading, progressSimulation]);

  return {
    showFormSubmitLoading,
    showFileUploadLoading,
    showGenericLoading,
    showLoadingWithProgress,
    hideLoading: hideLoadingWithCleanup,
    updateProgress,
  };
};