import React, { useCallback, useState } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { isFormVideo } from "@/features/form/types/form-content.types";
import { BuilderVideoCardProps } from "./types";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import BuilderItemTitleHeader from "../_pieces/BuilderItemTitleHeader";
import BuilderContentItemBaseCard from "../BuilderContentItemBaseCard";
import { FormImageFeature } from "@/features/form/types/form-feature.types";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";
import VideoPlayer from "@/shared/components/media/video/VideoPlayer";
import VideoUploadZone from "@/shared/components/media/video/VideoUploadZone";
import { useVideoUpload } from "@/shared/hooks/media/useVideoUpload";
import { fetchVideoPlayback } from "@/resources/api/services/storage/videos/videoUpload.api";
import { useBuilderVideoPlaybackSource } from "@/features/form-builder/hooks/video/useBuilderVideoPlaybackSource";
import { formatFileSize } from "@/shared/utils/file/fileValidation";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import styles from "./BuilderVideoCard.module.scss";

const BuilderVideoCard: React.FC<BuilderVideoCardProps> = ({
  id,
  sectionId,
  itemId,
  isSelected,
  onSelect,
  onClearSelection,
  isDragOverlayComponent = false,
  themeColor = "red",
  ...dataAttributes
}) => {
  const item = useFormBuilderStore((s) => {
    const section = s.sections.sections.find((sec) => sec.id === sectionId);
    const content = section?.content.find((c) => c.id === itemId);
    return content && isFormVideo(content) ? content : null;
  });

  const updateVideo = useFormBuilderStore((s) => s.updateVideo);
  const duplicateContent = useFormBuilderStore((s) => s.duplicateContent);
  const removeContent = useFormBuilderStore((s) => s.removeContent);

  const { activeItem } = useBuilderDnd();
  const { isContentCollapsed } = useFormBuilderCollapse();
  const isCollapsed = isContentCollapsed(itemId) || activeItem?.id === itemId;

  const { getActiveVideoFeatures, getAvailableVideoFeatures, toggleVideoFeature } = useFormContentFeature();
  const activeFeatures = getActiveVideoFeatures(itemId);
  const availableFeatures = getAvailableVideoFeatures();

  const getPlaybackSource = useBuilderVideoPlaybackSource();
  const videoUpload = useVideoUpload();
  const [isReplacing, setIsReplacing] = useState(false);

  const handleTitleChange = useCallback((title: string) => updateVideo(sectionId, itemId, { title }), [sectionId, itemId, updateVideo]);
  const handleDescriptionChange = useCallback(
    (description: string) => updateVideo(sectionId, itemId, { description }),
    [sectionId, itemId, updateVideo],
  );

  const handleSelectFile = useCallback(
    async (file: File) => {
      const result = await videoUpload.upload(file);
      if (!result) return;
      updateVideo(sectionId, itemId, {
        video: {
          videoId: result.videoId,
          mimeType: result.mimeType,
          size: result.size,
          durationSec: result.durationSec,
          codecWarning: result.codecWarning,
          audioWarning: result.audioWarning,
          alignment: item?.video?.alignment ?? "start",
          width: item?.video?.width,
          caption: item?.video?.caption,
        },
      });
      setIsReplacing(false);
    },
    [videoUpload, updateVideo, sectionId, itemId, item?.video],
  );

  const handleRemoveVideo = useCallback(() => {
    updateVideo(sectionId, itemId, { video: undefined });
    videoUpload.reset();
  }, [updateVideo, sectionId, itemId, videoUpload]);

  const handleCaptionChange = useCallback(
    (caption: string) => {
      if (item?.video) updateVideo(sectionId, itemId, { video: { ...item.video, caption } });
    },
    [sectionId, itemId, item?.video, updateVideo],
  );

  const handleDuplicate = useCallback(() => duplicateContent(sectionId, itemId), [sectionId, itemId, duplicateContent]);
  const handleDelete = useCallback(() => removeContent(sectionId, itemId), [sectionId, itemId, removeContent]);
  const handleToggleFeature = useCallback((feature: FormImageFeature) => toggleVideoFeature(itemId, feature), [itemId, toggleVideoFeature]);

  if (!item) return null;

  const showDescription = activeFeatures.includes("description");
  const showCaption = activeFeatures.includes("caption");
  const video = item.video;
  const playbackSource = video ? getPlaybackSource(video.videoId) : null;
  const showUploadZone = !video || isReplacing || videoUpload.phase !== "idle";

  return (
    <BuilderContentItemBaseCard
      id={id}
      itemId={itemId}
      sectionId={sectionId}
      itemType="video"
      isSelected={isSelected}
      onSelect={onSelect}
      onClearSelection={onClearSelection}
      onDuplicate={handleDuplicate}
      onDelete={handleDelete}
      availableFeatures={availableFeatures}
      activeFeatures={activeFeatures}
      onToggleFeature={handleToggleFeature}
      showRequiredButton={false}
      themeColor={themeColor}
      isDragOverlayComponent={isDragOverlayComponent}
      {...dataAttributes}
    >
      <BuilderItemTitleHeader
        title={item.title}
        description={showDescription ? item.description : undefined}
        onTitleChange={handleTitleChange}
        onDescriptionChange={showDescription ? handleDescriptionChange : undefined}
        titlePlaceholder="Título do vídeo (opcional)"
        descriptionPlaceholder="Descrição"
        isSelected={isSelected}
        isCollapsed={isCollapsed}
        themeColor={themeColor}
      />

      {!isCollapsed && (
        <div className={styles.body} style={{ "--theme-color": getThemeColor(themeColor) } as React.CSSProperties}>
          {video && playbackSource && !showUploadZone && (
            <>
              <VideoPlayer
                key={video.videoId}
                title={item.title || undefined}
                durationSec={video.durationSec}
                codecWarning={video.codecWarning}
                fetchPlayback={() => fetchVideoPlayback(playbackSource, video.videoId)}
              />
              <div className={styles.meta}>
                <span>{formatFileSize(video.size)}</span>
                <button type="button" className={styles.link} onClick={() => setIsReplacing(true)}>
                  Trocar vídeo
                </button>
                <button type="button" className={styles.link} onClick={handleRemoveVideo}>
                  Remover
                </button>
              </div>
              {video.codecWarning && (
                <p className={styles.warning}>
                  Este vídeo usa o codec HEVC e pode não tocar no Chrome/Firefox. Se possível, exporte em MP4 (H.264).
                </p>
              )}
              {video.audioWarning && (
                <p className={styles.warning}>
                  O áudio deste vídeo está num formato que muitos navegadores não tocam (ex.: AC-3) e ele pode ficar sem som.
                  Exporte novamente com áudio AAC.
                </p>
              )}
              {showCaption && (
                <input
                  className={styles.caption}
                  value={video.caption ?? ""}
                  placeholder="Legenda do vídeo"
                  onChange={(event) => handleCaptionChange(event.target.value)}
                />
              )}
            </>
          )}

          {showUploadZone && (
            <>
              <VideoUploadZone
                phase={videoUpload.phase}
                progress={videoUpload.progress}
                error={videoUpload.error}
                fileName={videoUpload.fileName}
                onSelectFile={(file) => void handleSelectFile(file)}
                onCancel={videoUpload.cancel}
              />
              {video && isReplacing && videoUpload.phase === "idle" && (
                <button type="button" className={styles.link} onClick={() => setIsReplacing(false)}>
                  Manter o vídeo atual
                </button>
              )}
            </>
          )}
        </div>
      )}
    </BuilderContentItemBaseCard>
  );
};

export default BuilderVideoCard;
