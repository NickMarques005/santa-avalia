import React from "react";
import Lottie from "lottie-react";
import { LottieAnimationProps } from "./types";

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
    </div>
  );
};

export default LottieAnimation;