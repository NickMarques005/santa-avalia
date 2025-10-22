import { FC } from "react";
import styles from "./ProfilePictureSection.module.scss";
import classNames from "classnames";
import { ProfilePictureSectionProps } from "./types";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { useProfilePictureSectionHandling } from "./hooks/useProfilePictureSectionHandling";
import SmartImage from "@/shared/components/image/SmartImage";

const ProfilePictureSection: FC<ProfilePictureSectionProps> = ({
  imageUrl,
  onUpload,
  onRemove,
  className,
  uploading,
  removing,
  isLoading
}) => {
  const { fileInputRef, handleOpenFileDialog, resetFileInput } = useProfilePictureSectionHandling();

  return (
    <div className={classNames(styles.container, className)}>
      <div className={styles.pictureContainer}>
        {imageUrl ? (
          <SmartImage
            src={imageUrl}
            alt="Foto de perfil"
            width={150}
            height={150}
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder}>
            <span>Sem imagem</span>
          </div>
        )}
      </div>

      <div className={styles.actionsContainer}>
        <div className={styles.buttons}>
          <SecondaryButton
            text="Enviar foto"
            onClick={handleOpenFileDialog}
            iconLeftName={"MdUpload"}
            loading={uploading}
            loadingText={"Carregando..."}
            disabled={isLoading}
            autoIconPadding
          />
          <SecondaryButton
            text="Remover"
            onClick={onRemove}
            iconLeftName={"IoMdTrash"}
            variant="outlined"
            loading={removing}
            loadingText={"Removendo..."}
            disabled={isLoading}
            autoIconPadding
          />
        </div>
        <input
          type="file"
          accept="image/jpeg,image/png"
          onChange={(e) => onUpload?.(e, resetFileInput)}
          ref={fileInputRef}
          style={{ display: "none" }}
        />
        <p className={styles.info}>
          Formatos suportados: JPG e PNG. Tamanho máximo: 5MB.
        </p>
      </div>
    </div>
  );
};

export default ProfilePictureSection;
