import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import clsx from "clsx";
import styles from "./FormSubmitSuccess.module.scss";
import LottieAnimation from "@/shared/components/media/lottie/LottieAnimation";
import { FormSubmitSuccessProps } from "./types";
import AnimationHelpers from "@/shared/utils/ui/animations/lottieAnimationHelpers";
import ScoreAnimatedBadge from "@/shared/components/primitives/badge/ScoreAnimatedBadge";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import images from "@/shared/utils/ui/images/images";
import { LuClipboardList } from "react-icons/lu";

const FormSubmitSuccess: React.FC<FormSubmitSuccessProps> = ({
  title = "Formulário enviado com sucesso!",
  description,
  themeColor = "blue",
  primaryButtonLabel,
  onPrimaryButtonClick,
  primaryButtonIcon,
  secondaryButtonLabel,
  onSecondaryButtonClick,
  secondaryButtonIcon,
  scoreData,
  className,
  seeResults = true,
  onSeeResultsClick,
  seeResultsButtonLabel = "Ver Resultado",
}) => {
  const animationConfig = AnimationHelpers.formSubmitSuccess();
  const formBuilderIconSrc = images.form_images.illustrations.generic_form_icon;

  const PrimaryButtonIcon = primaryButtonIcon;
  const SecondaryButtonIcon = secondaryButtonIcon;

  return (
    <div
      className={clsx(
        styles.successContainer,
        `theme-${themeColor}`,
        className,
      )}
    >
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={clsx(styles.iconWrapper)}>
            <div className={styles.shimmerOverlay} />
            <img
              className={styles.iconImg}
              role="img"
              src={formBuilderIconSrc}
              alt="Formulário enviado com sucesso"
            />
          </div>

          <div className={styles.textContent}>
            <h2 className={styles.title}>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
          </div>
        </div>

        <div className={styles.animationWrapper}>
          <LottieAnimation
            animationData={animationConfig.animationData}
            loop={animationConfig.loop}
            autoplay={true}
            width={animationConfig.width}
            height={animationConfig.height}
          />

          {scoreData && (
            <div className={styles.scoreContainer}>
              <ScoreAnimatedBadge
                score={scoreData.earned}
                maxScore={scoreData.max}
                color={scoreData.color}
                size={scoreData.size ?? 120}
                delay={600}
                strokeWidth={8}
              />
            </div>
          )}
        </div>

        {/* Ações */}
        <div className={styles.infoContainer}>
          <div className={styles.actions}>
            {seeResults && (
              <Button
                variant={"outline"}
                scheme={"neutral"}
                leftIcon={LuClipboardList}
                onClick={onSeeResultsClick ?? (() => {})}
                className={clsx(styles.seeResultsButton)}
              >
                {seeResultsButtonLabel ?? "Verificar Resultado"}
              </Button>
            )}
          </div>

          <BaseDivider
            color={"#ececec"}
            thickness={"0.25rem"}
            radius={"0.5rem"}
            maxWidth={"180px"}
            margin={"0"}
          />

          <div className={styles.actions}>
            {primaryButtonLabel && onPrimaryButtonClick && (
              <Button
                scheme={"primary"}
                variant={"outline"}
                leftIcon={PrimaryButtonIcon}
                onClick={onPrimaryButtonClick}
                className={styles.primaryButton}
              >
                {primaryButtonLabel}
              </Button>
            )}

            {secondaryButtonLabel && onSecondaryButtonClick && (
              <Button
                scheme={"neutral"}
                variant={"outline"}
                leftIcon={SecondaryButtonIcon}
                onClick={onSecondaryButtonClick}
                className={styles.secondaryButton}
              >
                {secondaryButtonLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default FormSubmitSuccess;
