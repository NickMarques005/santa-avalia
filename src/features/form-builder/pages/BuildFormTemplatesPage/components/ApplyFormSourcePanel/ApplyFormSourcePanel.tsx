import React, { useEffect, useMemo, useRef, useState } from "react";
import { LuLayers, LuListChecks, LuListPlus, LuReplace } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import ChoiceButtonList from "@/shared/components/controls/toggle/group/ChoiceButtonList";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import MidSection from "@/shared/components/composition/section/MidSection";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useIsFormStructureLocked } from "@/features/form-builder/hooks/useIsFormStructureLocked";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import type { FormHeader } from "@/features/form/types/form.types";
import type { ApplyFormSourceInput } from "@/app/stores/form-builder/types";
import styles from "./ApplyFormSourcePanel.module.scss";
import {
  ApplyFormSource,
  ApplyFormSourceMode,
  ApplyFormSourcePanelProps,
} from "./types";

type IncludeKey =
  | "header"
  | "banner"
  | "imageReference"
  | "themeColor"
  | "settings";

const INCLUDE_OPTIONS: {
  key: IncludeKey;
  label: string;
  hint?: string;
  isAvailable: (s: ApplyFormSource) => boolean;
}[] = [
  {
    key: "header",
    label: "Título e descrição",
    isAvailable: (s) => !!s.header?.title,
  },
  { key: "banner", label: "Banner", isAvailable: (s) => !!s.header?.bannerUrl },
  {
    key: "imageReference",
    label: "Imagem de referência",
    isAvailable: (s) => !!s.header?.imageReferenceUrl,
  },
  {
    key: "themeColor",
    label: "Cor do tema",
    isAvailable: (s) => !!s.themeColor,
  },
  {
    key: "settings",
    label: "Configurações",
    hint: "Não dá para desfazer com Ctrl+Z",
    isAvailable: (s) => !!s.settings,
  },
];

const MODE_OPTIONS = [
  {
    value: "append" as const,
    label: "Adicionar ao final do formulário",
    icon: LuListPlus,
  },
  {
    value: "replace" as const,
    label: "Substituir todo o conteúdo",
    icon: LuReplace,
  },
];

const pickHeader = (
  header: FormHeader,
  include: Set<IncludeKey>,
): Partial<FormHeader> | undefined => {
  const picked: Partial<FormHeader> = {
    ...(include.has("header") && {
      title: header.title,
      description: header.description ?? "",
    }),
    ...(include.has("banner") && {
      bannerUrl: header.bannerUrl,
      bannerImageId: header.bannerImageId ?? null,
    }),
    ...(include.has("imageReference") && {
      imageReferenceUrl: header.imageReferenceUrl,
      imageReferenceImageId: header.imageReferenceImageId ?? null,
    }),
  };
  return Object.keys(picked).length ? picked : undefined;
};

const ApplyFormSourcePanel: React.FC<ApplyFormSourcePanelProps> = ({
  source: openSource,
  onClose,
  onApplied,
}) => {
  // Guarda a última origem para o conteúdo não sumir durante a animação de saída.
  const lastSourceRef = useRef(openSource);
  if (openSource) lastSourceRef.current = openSource;
  const source = openSource ?? lastSourceRef.current;

  const applyFormSource = useFormBuilderStore((s) => s.applyFormSource);
  const currentSectionsCount = useFormBuilderStore(
    (s) => s.sections.sections.length,
  );
  const isCurrentFormEmpty = useFormBuilderStore(
    (s) => s.getTotalContentCount() === 0,
  );
  const themeColor = useFormBuilderStore((s) => s.theme.color);
  const isLocked = useIsFormStructureLocked();

  const [mode, setMode] = useState<ApplyFormSourceMode>("append");
  const [include, setInclude] = useState<Set<IncludeKey>>(new Set());

  // Cada abertura começa do zero: nada além das perguntas entra sem o usuário marcar.
  useEffect(() => {
    if (openSource) {
      setMode("append");
      setInclude(new Set());
    }
  }, [openSource]);

  const counts = useMemo(() => {
    const sections = source?.sections ?? [];
    return {
      sections: sections.length,
      questions: sections.reduce(
        (total, s) => total + s.content.filter(isFormQuestion).length,
        0,
      ),
    };
  }, [source]);

  if (!source) return null;

  // Form vazio: não há o que preservar, então substitui (some com a seção em branco inicial).
  const effectiveMode: ApplyFormSourceMode = isCurrentFormEmpty
    ? "replace"
    : mode;
  const isReplacing = effectiveMode === "replace" && !isCurrentFormEmpty;
  const sourceNoun = source.kind === "template" ? "template" : "formulário";
  const accentColor = themeColor ? getThemeColor(themeColor) : undefined;

  const toggleInclude = (key: IncludeKey, checked: boolean) =>
    setInclude((prev) => {
      const next = new Set(prev);
      if (checked) next.add(key);
      else next.delete(key);
      return next;
    });

  const handleApply = () => {
    const input: ApplyFormSourceInput = {
      sections: source.sections,
      mode: effectiveMode,
      header: source.header && pickHeader(source.header, include),
      themeColor: include.has("themeColor") ? source.themeColor : undefined,
      settings: include.has("settings") ? source.settings : undefined,
    };
    applyFormSource(input);
    onApplied?.(effectiveMode);
    onClose();
  };

  return (
    <BaseFloatingPanel
      isOpen={!!openSource}
      onClose={onClose}
      size="sm"
      hasOverlay
      overlayDismissible
      overflow="hidden"
    >
      <FloatingPanelHeader
        title={
          source.kind === "template"
            ? "Usar template"
            : "Usar formulário do Google"
        }
        onClose={onClose}
      />

      <FloatingPanelContent className={styles.content}>
        <div className={styles.summary}>
          <strong className={styles.sourceTitle}>{source.title}</strong>
          <span className={styles.stats}>
            <span>
              <LuLayers size={13} /> {counts.sections} seções
            </span>
            <span>
              <LuListChecks size={13} /> {counts.questions} perguntas
            </span>
          </span>
        </div>

        {isLocked && (
          <p className={styles.lockedNotice}>
            Este formulário está somente leitura. Abra uma revisão para poder
            alterar o conteúdo.
          </p>
        )}

        {!isCurrentFormEmpty && (
          <MidSection
            title="Como aplicar"
            description="Onde o conteúdo entra no formulário atual."
            variant="compact"
          >
            <ChoiceButtonList
              options={MODE_OPTIONS}
              value={mode}
              onChange={setMode}
              disabled={isLocked}
              ariaLabel="Como aplicar"
            />
            {isReplacing && (
              <p className={styles.replaceNotice}>
                {currentSectionsCount === 1
                  ? "A seção atual será removida."
                  : `As ${currentSectionsCount} seções atuais serão removidas.`}{" "}
                Dá para desfazer com Ctrl+Z.
              </p>
            )}
          </MidSection>
        )}

        <MidSection
          title="O que incluir"
          description={`Itens que não existem no ${sourceNoun} ficam bloqueados.`}
          variant="compact"
          contentClassName={styles.includeList}
        >
          <CheckboxRow
              id="apply-source-sections"
              label="Seções e perguntas"
              hint="Sempre incluídas"
              checked
              disabled
              onChange={() => undefined}
              accentColor={accentColor}
            />
          {INCLUDE_OPTIONS.map((option) => {
            const isAvailable = option.isAvailable(source);
            return (
              <CheckboxRow
                key={option.key}
                id={`apply-source-${option.key}`}
                label={option.label}
                hint={isAvailable ? option.hint : `Este ${sourceNoun} não tem`}
                checked={isAvailable && include.has(option.key)}
                onChange={(checked) => toggleInclude(option.key, checked)}
                disabled={isLocked || !isAvailable}
                accentColor={accentColor}
              />
            );
          })}
        </MidSection>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          onClick={onClose}
          size="md"
          radius="pill"
          scheme="neutral"
          variant="outline"
        >
          Cancelar
        </Button>
        <Button
          onClick={handleApply}
          disabled={isLocked}
          size="md"
          radius="pill"
          scheme={isReplacing ? "danger" : "primary"}
          variant="filled"
        >
          {isReplacing ? "Substituir" : "Aplicar"}
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default ApplyFormSourcePanel;
