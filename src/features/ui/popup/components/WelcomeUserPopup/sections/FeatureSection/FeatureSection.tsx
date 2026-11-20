import React from "react";
import { LuArrowRight, LuX } from "react-icons/lu";
import clsx from "clsx";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import styles from "./FeatureSection.module.scss";
import { WelcomeFeatureItem, WelcomeFeatureSlide } from "../../types";

export interface FeatureSectionProps {
  slide: WelcomeFeatureSlide;
  onClose: () => void;
  onCtaClick: () => void;
  isNavigatingForward: boolean;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({
  slide,
  onClose,
  onCtaClick,
}) => {
  return (
    <div className={styles.section}>
      <div
        className={styles.imageHeader}
        style={{ background: slide.backgroundGradient }}
      >
        {slide.backgroundImage && (
          <img
            src={slide.backgroundImage}
            alt=""
            aria-hidden="true"
            className={styles.bgImage}
            draggable={false}
          />
        )}

        <IconToggleButton
          icon={LuX}
          iconSize={18}
          ariaLabel="Fechar boas-vindas"
          onClick={onClose}
          variant="glass"
          scheme="white"
          size="sm"
          radius="circle"
          className={styles.closeButton}
        />
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>{slide.title}</h2>
        <p className={styles.description}>{slide.description}</p>

        {slide.cta && (
          <ButtonLink
            to={slide.cta.to}
            onClick={onCtaClick}
            variant="ghost"
            scheme="primary"
            size="sm"
            rightIcon={LuArrowRight}
            className={styles.cta}
          >
            {slide.cta.label}
          </ButtonLink>
        )}

        <div
          className={clsx(
            styles.featureList,
            slide.featureLayout === "grid" && styles.grid,
          )}
        >
          {slide.features.map((item) => (
            <FeatureCard
              key={item.title}
              item={item}
              isGrid={slide.featureLayout === "grid"}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

interface FeatureCardProps {
  item: WelcomeFeatureItem;
  isGrid: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ item, isGrid }) => {
  return (
    <div className={clsx(styles.card, isGrid && styles.cardGrid)}>
      <div
        className={styles.iconWrap}
        style={{
          background: item.iconBg,
          boxShadow: `0 4px 24px ${item.iconShadowColor}`,
        }}
        aria-hidden="true"
      >
        <img
          src={item.image}
          alt=""
          className={styles.iconImage}
          draggable={false}
        />
        {/* Gradiente de sombra na base da imagem */}
        <div
          className={styles.iconGradient}
          style={{
            background: `linear-gradient(to top, ${item.iconBg} 0%, transparent 60%)`,
          }}
        />
      </div>
      <div className={styles.cardText}>
        <span className={styles.cardTitle}>{item.title}</span>
        <span className={styles.cardDescription}>{item.description}</span>
      </div>
    </div>
  );
};

export default FeatureSection;
