import React from "react";
import { MotionConfig, motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { LuX } from "react-icons/lu";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import LottieAnimation from "@/shared/components/media/lottie/LottieAnimation";
import useLottieAnimationData from "@/shared/hooks/media/useLottieAnimationData";
import { LazyLottieAnimations } from "@/shared/utils/ui/animations/lottieAnimationRegistry";
import images from "@/shared/utils/ui/images/images";
import { formIconCelebrateVariants, formIconEnterVariants } from "./constants/formIconMotion";
import styles from "./FormPublishedToast.module.scss";

export interface FormPublishedToastProps {
  toastId: string;
  visible: boolean;
  formTitle: string;
  /** Form de evento: avaliadores designados já podem responder. */
  isEventForm?: boolean;
}

const { generic_form_icon } = images.form_images.illustrations;
const animation = LazyLottieAnimations.formPublished;

/** Toast de form publicado: ícone do form com o check + confete tocando no canto inferior direito. */
const FormPublishedToast: React.FC<FormPublishedToastProps> = ({ toastId, visible, formTitle, isEventForm }) => {
  const animationData = useLottieAnimationData(animation);

  return (
    <BaseToast toastId={toastId} visible={visible} containerClassName={styles.container} maxWidth={400}>
      <div className={styles.card}>
        <div className={styles.media} aria-hidden>
          {/* reducedMotion="user": sem movimento pra quem pediu isso no sistema. */}
          <MotionConfig reducedMotion="user">
            <motion.div
              className={styles.formIconLayer}
              variants={formIconEnterVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.img
                className={styles.formIcon}
                src={generic_form_icon}
                alt=""
                variants={formIconCelebrateVariants}
                initial="rest"
                // O pulo só conta a partir do Lottie pronto (no primeiro uso ele ainda baixa o JSON).
                animate={animationData ? "celebrate" : "rest"}
              />
            </motion.div>
          </MotionConfig>
          <span className={styles.badge}>
            {animationData && (
              <LottieAnimation
                animationData={animationData}
                width={animation.defaultWidth}
                height={animation.defaultHeight}
                loop={animation.loop}
              />
            )}
          </span>
        </div>

        <div className={styles.text}>
          <span className={styles.eyebrow}>Formulário publicado</span>
          <strong className={styles.title}>{formTitle || "Formulário sem título"}</strong>
          <span className={styles.meta}>
            {isEventForm ? "Os avaliadores designados já podem responder." : "A estrutura está travada para edição."}
          </span>
        </div>

        <button type="button" className={styles.close} onClick={() => toast.dismiss(toastId)} aria-label="Fechar">
          <LuX size={14} />
        </button>
      </div>
    </BaseToast>
  );
};

export default FormPublishedToast;
