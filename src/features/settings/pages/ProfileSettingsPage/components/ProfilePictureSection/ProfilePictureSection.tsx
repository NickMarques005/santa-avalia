import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import styles from "./ProfilePictureSection.module.scss";
import classNames from "classnames";
import { ProfilePictureSectionProps } from "./types";
import { useProfilePictureSectionHandling } from "./hooks/useProfilePictureSectionHandling";
import SmartImage from "@/shared/components/primitives/image/SmartImage";
import { MdUpload } from "react-icons/md";
import { IoMdTrash } from "react-icons/io";

const ProfilePictureSection: FC<ProfilePictureSectionProps> = ({
  imageUrl,
  onUpload,
  onRemove,
  className,
  uploading,
  removing,
  isLoading,
}) => {
  const { fileInputRef, handleOpenFileDialog, resetFileInput } =
    useProfilePictureSectionHandling();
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
          <Button
            leftIcon={MdUpload}
            onClick={handleOpenFileDialog}
            disabled={isLoading}
            loading={uploading}
            loadingText={"Carregando..."}
            variant={"outline"}
            scheme={"neutral"}
            className={"mobile-full-width-control"}
          >
            Enviar foto
          </Button>
          <Button
            leftIcon={IoMdTrash}
            onClick={onRemove}
            disabled={isLoading}
            loading={removing}
            loadingText={"Removendo..."}
            scheme={"danger"}
            variant={"outline"}
            className={"mobile-full-width-control"}
          >
            Remover
          </Button>
        </div>
        <input
          type="file"
          accept="image/jpeg,image/png"
          onChange={(e) => onUpload?.(e, resetFileInput)}
          ref={fileInputRef}
          style={{
            display: "none",
          }}
        />
        <p className={styles.info}>
          Formatos suportados: JPG e PNG. Tamanho máximo: 5MB.
        </p>
      </div>
    </div>
  );
};

export default ProfilePictureSection;
