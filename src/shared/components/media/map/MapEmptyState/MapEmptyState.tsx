import React from "react";
import clsx from "clsx";
import { FaMapLocationDot } from "react-icons/fa6";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import styles from "./MapEmptyState.module.scss";

interface MapEmptyStateProps {
  title: string;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  cta?: React.ReactNode;
  className?: string;
}

const MapEmptyState: React.FC<MapEmptyStateProps> = ({
  title,
  description,
  icon = <FaMapLocationDot size={42} aria-hidden="true" />,
  cta,
  className,
}) => (
  <div className={clsx(styles.placeholder, className)}>
    <EmptyStateFallback
      title={title}
      description={description}
      icon={icon}
      iconImgBackground={
        images.generic_images.illustration.background_map_illustration
      }
      size="medium"
      showCircularBackground
      centered
      cta={cta}
    />
  </div>
);

export default MapEmptyState;
