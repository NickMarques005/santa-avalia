import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { nanoid } from "nanoid";
import { OptionItem } from "@/shared/types/components/base-fields.types";
import styles from "./BuilderEditableOptions.module.scss";
import { BuilderEditableOptionsProps } from "./types";
import BuilderChoiceOption from "../BuilderChoiceOption";
import AddChoiceOptionButton from "../AddChoiceOptionButton";
import SortableChoiceOption from "../SortableChoiceOption";
import BuilderOtherOption, { setAllowOther } from "../BuilderOtherOption";
import { OTHER_DEFAULT_LABEL } from "@/features/form/constants/otherOption.constants";
import SortableContainer from "@/shared/components/utility/drag/SortableContainer";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import RandomizeOptionsFeature from "../../_features/RandomizeOptionsFeature";
import { uploadImage } from "@/resources/cloudinary/storage/image/uploadImage";
import { deleteImage } from "@/resources/cloudinary/storage/image/deleteImage";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";
import RemoteEditIndicator from "@/shared/components/collaboration/RemoteEditIndicator";

const MAX_OPTION_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const VALID_OPTION_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const BuilderEditableOptions: React.FC<BuilderEditableOptionsProps> = ({
  questionId,
  options,
  onOptionsChange,
  type = "radio",
  disabled = false,
  isSelected = false,
  className,
  themeColor = "blue",
  optionsConfig = {},
  onOptionsConfigChange,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingOptionId, setUploadingOptionId] = useState<string | null>(
    null,
  );
  const { error } = useRequestToast();

  // Awareness por campo "options" — só faz sentido pra perguntas
  // reais (grid/preview não passam questionId aqui do mesmo jeito, mas
  // `questionId` já é opcional na prop, então o guard cobre isso).
  const { entriesByObject: awarenessEntries, setFocusedItem, releaseFocusedItem } = useFormBuilderYjs();
  const optionsEditors = questionId
    ? (awarenessEntries.get(questionId) ?? []).filter(
        (entry) => entry.field === "options",
      )
    : [];
  useEffect(() => {
    if (!questionId) return;
    if (editingId !== null) setFocusedItem({ type: "question", id: questionId, field: "options" });
    else if (isSelected) setFocusedItem({ type: "question", id: questionId });
    else releaseFocusedItem({ type: "question", id: questionId });
  }, [editingId, isSelected, questionId, setFocusedItem, releaseFocusedItem]);

  // imageId "original" (já persistido no backend) de cada opção no momento
  // em que este componente montou — mesma lógica de originalRef em
  // useImageHandling: só é seguro deletar do Cloudinary imediatamente uma
  // imagem que NÃO é essa (ou seja, foi enviada nesta sessão e ainda não foi
  // confirmada por um save). Opção nova (sem entrada aqui) tem original
  // implícito null — qualquer imageId nela é sempre seguro de deletar.
  const originalOptionImageIdsRef = useRef<Record<string, string | null>>(
    Object.fromEntries(options.map((opt) => [opt.id, opt.imageId ?? null])),
  );

  // Hook para verificar features ativas
  const { hasFeature } = useFormContentFeature();
  const hasRandomize = questionId
    ? hasFeature(questionId, "randomizeOptions")
    : false;

  const handleAddOption = () => {
    const newOption: OptionItem = {
      id: nanoid(),
      label: `Opção ${options.length + 1}`,
    };
    onOptionsChange?.([...options, newOption]);
  };

  const handleRemoveOption = (optionId: string) => {
    if (options.length <= 1) return;
    onOptionsChange?.(options.filter((opt) => opt.id !== optionId));
  };

  const handleSaveEdit = (optionId: string, newLabel: string) => {
    onOptionsChange?.(
      options.map((opt) =>
        opt.id === optionId ? { ...opt, label: newLabel } : opt,
      ),
    );
    setEditingId(null);
  };

  const handleReorder = (newOptions: OptionItem[]) => {
    onOptionsChange?.(newOptions);
  };

  // Upload/remoção de imagem por opção — reaproveita o contexto "form-inline"
  // (não há pasta dedicada pra imagem de opção). Ao contrário de
  // useImageHandling (um único slot), aqui é preciso rastrear qual opção
  // está em upload e não apaga a imagem antiga no replace: se ela já estava
  // salva (não-temp), só o backend deve limpá-la ao confirmar o save.
  const handleOptionImageSelect = async (optionId: string, file: File) => {
    if (!VALID_OPTION_IMAGE_TYPES.includes(file.type)) {
      error("Apenas imagens JPG, PNG e WebP são permitidas.");
      return;
    }
    if (file.size > MAX_OPTION_IMAGE_SIZE) {
      error("A imagem deve ter no máximo 5MB.");
      return;
    }

    setUploadingOptionId(optionId);
    try {
      const { url, imageId } = await uploadImage(file, "form-inline");
      onOptionsChange?.(
        options.map((opt) =>
          opt.id === optionId ? { ...opt, imageUrl: url, imageId } : opt,
        ),
      );
    } catch (err) {
      console.error("[BuilderEditableOptions] upload da imagem falhou:", err);
      error("Erro ao fazer upload da imagem. Tente novamente.");
    } finally {
      setUploadingOptionId(null);
    }
  };

  const handleOptionImageRemove = async (optionId: string) => {
    const option = options.find((opt) => opt.id === optionId);
    const imageId = option?.imageId;

    onOptionsChange?.(
      options.map((opt) =>
        opt.id === optionId
          ? { ...opt, imageUrl: undefined, imageId: null }
          : opt,
      ),
    );

    // só deleta imediatamente se for diferente do imageId original (upload
    // desta sessão ainda não confirmado por um save) — imagem já persistida
    // é limpa pelo backend ao confirmar a remoção no save
    const original = originalOptionImageIdsRef.current[optionId] ?? null;
    if (imageId && imageId !== original) {
      try {
        await deleteImage(imageId);
      } catch (err) {
        console.error("[BuilderEditableOptions] remoção da imagem falhou:", err);
      }
    }
  };

  // Modo preview (resposta)
  if (disabled) {
    return (
      <div className={clsx(styles.optionsPreview, className)}>
        {options.map((option) => (
          <BuilderChoiceOption
            key={option.id}
            id={option.id}
            label={option.label}
            leadingType={type}
            isEditing={false}
            disabled={true}
            imageUrl={option.imageUrl}
            showImageButton={false}
            showRemoveButton={false}
            themeColor={themeColor}
            questionId={questionId}
          />
        ))}
        {optionsConfig.allowOther && (
          <BuilderChoiceOption
            id="other-option"
            label={optionsConfig.otherLabel || OTHER_DEFAULT_LABEL}
            leadingType={type}
            isEditing={false}
            disabled={true}
            showImageButton={false}
            showRemoveButton={false}
            themeColor={themeColor}
          />
        )}
      </div>
    );
  }

  // Modo builder (edição)
  return (
    <div className={clsx(styles.optionsShell, className)}>
      {isSelected && hasRandomize && (
        <RandomizeOptionsFeature themeColor={themeColor} />
      )}
      {optionsEditors.length > 0 && (
        <RemoteEditIndicator
          entries={optionsEditors}
          className={styles.remoteEditIndicator}
        />
      )}
      <div className={clsx(styles.optionsBuilder, className)}>
        <div className={styles.optionsContainerWrapper}>
          <SortableContainer
            items={options}
            onReorder={handleReorder}
            dragActivationDistance={8}
          >
            {options.map((option) => (
              <SortableChoiceOption
                key={option.id}
                sortableId={option.id}
                id={option.id}
                label={option.label}
                leadingType={type}
                isEditing={editingId === option.id}
                onStartEdit={() => setEditingId(option.id)}
                onSaveEdit={(newLabel) => handleSaveEdit(option.id, newLabel)}
                onCancelEdit={() => setEditingId(null)}
                onRemove={() => handleRemoveOption(option.id)}
                imageUrl={option.imageUrl}
                imageUploading={uploadingOptionId === option.id}
                onImageSelect={(file) =>
                  handleOptionImageSelect(option.id, file)
                }
                onImageRemove={() => handleOptionImageRemove(option.id)}
                showImageButton={true}
                showRemoveButton={true}
                removeDisabled={options.length <= 1}
                themeColor={themeColor}
                questionId={questionId}
              />
            ))}
          </SortableContainer>
        </div>

        {optionsConfig.allowOther && onOptionsConfigChange && (
          <BuilderOtherOption
            optionsConfig={optionsConfig}
            onOptionsConfigChange={onOptionsConfigChange}
            leadingType={type}
            themeColor={themeColor}
          />
        )}

        <AddChoiceOptionButton
          leadingType={type}
          onClick={handleAddOption}
          themeColor={themeColor}
        />
        {!optionsConfig.allowOther && onOptionsConfigChange && (
          <AddChoiceOptionButton
            label={`Adicionar "${OTHER_DEFAULT_LABEL}"`}
            leadingType={type}
            onClick={() => onOptionsConfigChange(setAllowOther(optionsConfig, true))}
            themeColor={themeColor}
          />
        )}
      </div>
    </div>
  );
};

export default BuilderEditableOptions;
