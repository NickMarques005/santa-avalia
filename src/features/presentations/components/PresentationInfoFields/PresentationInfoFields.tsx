import React, { useEffect } from "react";
import { FaPersonChalkboard } from "react-icons/fa6";
import ImageUploadField from "@/shared/components/controls/input/ImageUploadField";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import StandaloneMuiDatePicker from "@/shared/mui/components/picker/StandaloneMuiDatePicker";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import {
  isPastPresentationDate,
  type PresentationInfoValues,
} from "@/features/presentations/helpers/presentationInfo";
import styles from "./PresentationInfoFields.module.scss";

interface PresentationInfoFieldsProps {
  values: PresentationInfoValues;
  onChange: (values: PresentationInfoValues) => void;
  disabled?: boolean;
  /** Avisa quando a data já passou — só faz sentido antes de iniciar (rascunho). Default: true. */
  warnPastDate?: boolean;
}

// Avatar, nome, descrição e data da apresentação. A data só agenda (organização/aviso) — iniciar continua manual.
// O avatar vai para temp/ no upload; o backend move para a pasta das apresentações ao salvar (e apaga o antigo).
const PresentationInfoFields: React.FC<PresentationInfoFieldsProps> = ({
  values,
  onChange,
  disabled,
  warnPastDate = true,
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
    <CustomWrapper fullHeight={false} gap="1.5rem">
      <ContentSection
        title="Informações básicas"
        description="Avatar, nome e descrição da apresentação."
      >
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
      </ContentSection>
      <ContentSection
        title="Data da apresentação"
        description="Opcional. Marca a apresentação como agendada; você inicia manualmente no dia."
      >
        <div className={styles.dateField}>
          <StandaloneMuiDatePicker
            value={values.startDate || null}
            onChange={(startDate) => set({ startDate })}
            clearable
            disabled={disabled}
          />
        </div>
        {warnPastDate && isPastPresentationDate(values.startDate) && (
          <AlertMessage
            variant="warning"
            className={styles.pastDateAlert}
            compact
            dismissible={false}
            title="Essa data já passou"
            description="A apresentação ainda não foi iniciada. Escolha uma nova data ou limpe o campo se ainda não houver dia definido."
          />
        )}
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationInfoFields;
