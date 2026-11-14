import React, { useEffect } from "react";
import { FaPersonChalkboard } from "react-icons/fa6";
import ImageUploadField from "@/shared/components/controls/input/ImageUploadField";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import StandaloneMuiDatePicker from "@/shared/mui/components/picker/StandaloneMuiDatePicker";
import type { PresentationInfoValues } from "@/features/presentations/helpers/presentationInfo";
import styles from "./PresentationInfoFields.module.scss";

interface PresentationInfoFieldsProps {
  values: PresentationInfoValues;
  onChange: (values: PresentationInfoValues) => void;
  disabled?: boolean;
}

// Avatar, nome, descrição e data da apresentação. A data só agenda (organização/aviso) — iniciar continua manual.
// O avatar vai para temp/ no upload; o backend move para a pasta das apresentações ao salvar (e apaga o antigo).
const PresentationInfoFields: React.FC<PresentationInfoFieldsProps> = ({
  values,
  onChange,
  disabled,
}) => {
  const set = (patch: Partial<PresentationInfoValues>) =>
    onChange({ ...values, ...patch });

  const image = useImageHandling({
    context: "presentation",
    initialUrl: values.image?.url ?? null,
    initialImageId: values.image?.imageId ?? null,
    onImageUpload: (url, imageId) =>
      onChange({ ...values, image: { url, imageId } }),
    onImageRemove: () => onChange({ ...values, image: null }),
  });

  // O valor do formulário manda: depois de salvar (temp/ → definitivo) ou descartar, o hook passa a olhar o mesmo
  // arquivo — senão "remover" tentaria apagar um temp/ que já foi movido.
  const { reset: resetImage, imageId: hookImageId } = image;
  const valueImageId = values.image?.imageId ?? null;
  const valueImageUrl = values.image?.url ?? null;
  useEffect(() => {
    if (valueImageId !== hookImageId) resetImage(valueImageUrl, valueImageId);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só reage ao valor externo mudar
  }, [valueImageId, valueImageUrl]);

  return (
    <div className={styles.fields}>
      <div className={styles.topRow}>
        <ImageUploadField
          previewUrl={values.image?.url ?? null}
          uploading={image.uploading}
          onSelectImage={image.handleSelectImage}
          onDropFile={image.handleUploadFile}
          onRemoveImage={
            values.image && !disabled
              ? () => void image.handleRemoveImage()
              : undefined
          }
          placeholderIcon={FaPersonChalkboard}
          placeholderText="Avatar"
          size={112}
          disabled={disabled}
          alt="Avatar da apresentação"
        />
        <div className={styles.topFields}>
          <FormInputField
            id="presentation-name"
            placeholder="Ex: Banca de TCC — Engenharia de Software"
            value={values.name}
            onChange={(e) => set({ name: e.target.value })}
            maxLength={120}
            showTitle
            title="Nome"
            required
            theme="default"
            showErrorBalloon={false}
            disabled={disabled}
          />
          <FormTextAreaField
            id="presentation-description"
            value={values.description}
            onChange={(e) => set({ description: e.target.value })}
            placeholder="Descreva brevemente a apresentação (opcional)"
            rows={3}
            maxLength={1000}
            showCharCount
            showTitle
            label="Descrição"
            theme="default"
            disabled={disabled}
          />
        </div>
      </div>
      <div className={styles.dateField}>
        <span className={styles.label}>Data da apresentação (opcional)</span>
        <StandaloneMuiDatePicker
          value={values.startDate || null}
          onChange={(startDate) => set({ startDate })}
          clearable
          disabled={disabled}
        />
        <span className={styles.hint}>
          Marca a apresentação como agendada. Você inicia manualmente no dia.
        </span>
      </div>
    </div>
  );
};

export default PresentationInfoFields;
