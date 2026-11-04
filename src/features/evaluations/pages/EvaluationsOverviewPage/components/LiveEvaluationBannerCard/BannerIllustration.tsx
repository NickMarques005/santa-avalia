import React from "react";
import images from "@/shared/utils/ui/images/images";

const BannerIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <img
    src={images.evaluation_images.illustrations.live_evaluations_banner_illustration}
    alt=""
    aria-hidden="true"
    className={className}
    loading="lazy"
  />
);

export default BannerIllustration;
