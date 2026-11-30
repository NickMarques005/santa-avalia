import React, { lazy, Suspense } from "react";
import { LottieAnimationProps } from "./types";

// lottie-web (~650 KB) só baixa quando uma animação aparece; o wrapper já reserva o tamanho.
const Lottie = lazy(() => import("lottie-react"));

const LottieAnimation: React.FC<LottieAnimationProps> = ({
  animationData,
  width = 120,
  height = 120,
  loop = true,
  autoplay = true,
  className,
}) => {
  return (
    <div
      className={className}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: 0, // Remove espaço extra do inline
      }}
    >
      <Suspense fallback={null}>
        <Lottie
          animationData={animationData}
          loop={loop}
          autoplay={autoplay}
          style={{
            width: `${width}px`,
            height: `${height}px`,
            objectFit: "contain", // Mantém proporção
          }}
        />
      </Suspense>
    </div>
  );
};

export default LottieAnimation;