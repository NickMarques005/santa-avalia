import {
  AnimationConfig,
  LottieAnimationMeta,
  LottieComponentConfig,
  LoadingConfig,
  LottieConfigOverrides,
  LoadingConfigOverrides,
} from "@/shared/types/ui/animation.types";

export function getLottieConfig(
  animation: LottieAnimationMeta,
  overrides?: LottieConfigOverrides
): LottieComponentConfig {
  return {
    animationData: animation.data as object,
    width: overrides?.width ?? animation.defaultWidth,
    height: overrides?.height ?? animation.defaultHeight,
    loop: overrides?.loop ?? animation.loop,
  };
}

export function getLoadingConfig(
  preset: AnimationConfig,
  overrides?: LoadingConfigOverrides
): LoadingConfig {
  return {
    message: overrides?.message ?? preset.message,
    timeout: overrides?.timeout ?? preset.timeout,
    showProgress: overrides?.showProgress ?? preset.showProgress,
    progressConfig: overrides?.progressConfig ?? preset.progressConfig,
    lottieConfig: getLottieConfig(preset, {
      width: overrides?.width,
      height: overrides?.height,
    }),
  };
}