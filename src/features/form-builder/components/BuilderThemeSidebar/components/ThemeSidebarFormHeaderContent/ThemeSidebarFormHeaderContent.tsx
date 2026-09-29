import React from "react";
import styles from "./ThemeSidebarFormHeaderContent.module.scss";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import ImagePreviewWrapper from "@/shared/components/primitives/image/ImagePreviewWrapper";
import { useUploadFormHeaderImagesBehavior } from "../../hooks/useUploadHeaderImagesBehavior";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import UploadButton from "@/shared/components/controls/toggle/button/UploadButton";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";
import { LuImage, LuImagePlus, LuTrash2 } from "react-icons/lu";

const ThemeSidebarFormHeaderContent: React.FC = () => {
  const {
    header,
    bannerInputRef,
    imageRefInputRef,
    bannerUploading,
    imageRefUploading,
    handleBannerClick,
    handleImageRefClick,
    handleBannerUpload,
    handleImageRefUpload,
    handleRemoveBanner,
    handleRemoveImageRef,
  } = useUploadFormHeaderImagesBehavior();

  return (
    <div className={styles.content}>
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Cabeçalho</h4>
        <p className={styles.sectionDescription}>
          Personalize a aparência do cabeçalho do formulário
        </p>
      </div>

      <div className={styles.imageSection}>
        <div className={styles.imageHeader}>
          <label className={styles.imageLabel}>
            <LuImage size={16} color="#64748b" />
            <span>Banner</span>
          </label>
          {header?.bannerUrl && (
            <IconToggleButton
              icon={LuTrash2}
              iconSize={14}
              ariaLabel="Remover banner"
              onClick={handleRemoveBanner}
              variant="outline"
              scheme="danger"
              size="xxs"
            />
          )}
        </div>

        <div className={styles.uploadWrap}>
          {header?.bannerUrl ? (
            <ImagePreviewWrapper
              src={header.bannerUrl}
              alt="Banner do formulário"
              overlayText="Alterar banner"
              onClick={handleBannerClick}
            />
          ) : (
            <UploadButton
              text="Escolher banner"
              hint="Recomendado: 1200x300px"
              onClick={handleBannerClick}
            />
          )}
          {bannerUploading && (
            <div className={styles.uploadLoaderOverlay}>
              <BaseLoaderBox size={26} showLabel={false} variant="white" />
            </div>
          )}
        </div>

        <input
          ref={bannerInputRef}
          type="file"
          accept="image/*"
          onChange={handleBannerUpload}
          className={styles.hiddenInput}
        />
      </div>

      <div className={styles.imageSection}>
        <div className={styles.imageHeader}>
          <label className={styles.imageLabel}>
            <LuImagePlus size={16} color="#64748b" />
            <span>Imagem de Referência</span>
          </label>
          {header?.imageReferenceUrl && (
            <IconToggleButton
              icon={LuTrash2}
              iconSize={14}
              ariaLabel="Remover imagem de referência"
              onClick={handleRemoveImageRef}
              variant="outline"
              scheme="danger"
              size="xxs"
            />
          )}
        </div>

        <div className={styles.uploadWrap}>
          {header?.imageReferenceUrl ? (
            <ImagePreviewWrapper
              src={header.imageReferenceUrl}
              alt="Imagem de referência"
              overlayText="Alterar imagem"
              square
              onClick={handleImageRefClick}
            />
          ) : (
            <UploadButton
              text="Escolher imagem"
              hint="Recomendado: 400x400px"
              square
              onClick={handleImageRefClick}
            />
          )}
          {imageRefUploading && (
            <div className={styles.uploadLoaderOverlay}>
              <BaseLoaderBox size={26} showLabel={false} variant="white" />
            </div>
          )}
        </div>

        <input
          ref={imageRefInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageRefUpload}
          className={styles.hiddenInput}
        />
      </div>

      <HintMessage iconSize={16} variant="info">
        O banner aparece no topo do formulário. A imagem de referência é útil
        para identificar projetos ou eventos específicos.
      </HintMessage>
    </div>
  );
};

export default ThemeSidebarFormHeaderContent;
