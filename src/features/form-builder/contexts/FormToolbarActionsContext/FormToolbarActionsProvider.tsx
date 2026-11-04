import React, { useMemo, useCallback } from "react";
import { FormToolbarActionsProviderProps } from "./types";
import {
  FormToolbarAction,
  FormToolbarActionType,
} from "@/features/form-builder/types/form-builder-actions.types";
import { FormToolbarActionsContext } from "./FormToolbarActionsContext";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useBuilderFormActions } from "../BuilderFormActionsContext";
import { useFormSelectionToImportPanel } from "../../hooks/toolbar/useFormSelectionToImportPanel";
import { useBuilderSearchItem } from "../BuilderSearchItemContext";
import { useIsFormStructureLocked } from "../../hooks/useIsFormStructureLocked";
import { MAX_VIDEOS_PER_FORM } from "@/shared/types/media/video.types";

// Provider que gerencia as ações disponíveis na toolbar
import {
  TbFileImport,
  TbLayoutList,
  TbPhoto,
  TbVideo,
  TbPlus,
  TbSearch,
  TbSearchOff,
} from "react-icons/tb";
import { MdTitle } from "react-icons/md";
const FormToolbarActionsProvider: React.FC<FormToolbarActionsProviderProps> = ({
  children,
}) => {
  const sections = useFormBuilderStore((s) => s.sections.sections);

  // Importa as ações do BuilderFormActionProvider
  const { addNewQuestion, addNewTitleDescription, addNewImage, addNewVideo, addNewSection } =
    useBuilderFormActions();

  // Limite de vídeos por formulário (armazenamento): a ação some do alcance quando atinge.
  const videoCount = useFormBuilderStore((s) =>
    s.sections.sections.reduce((total, section) => total + section.content.filter((item) => item.type === "video").length, 0),
  );
  const videoLimitReached = videoCount >= MAX_VIDEOS_PER_FORM;

  // Hook para gerenciar o painel de importação
  const { openFormSelectionPanel } = useFormSelectionToImportPanel();

  // Hook para gerenciar a busca
  const { toggleSearch, isSearchOpen } = useBuilderSearchItem();

  // Form publicado/arquivado: estrutura congelada — só a busca continua disponível.
  const isLocked = useIsFormStructureLocked();

  // Definição das ações disponíveis na toolbar
  const actions: FormToolbarAction[] = useMemo(() => {
    const baseActions: FormToolbarAction[] = [
      {
        id: "search",
        label: isSearchOpen ? "Fechar busca" : "Buscar item",
        // Com a busca ativa, o botão fecha a busca ao ser clicado de novo —
        // o ícone precisa refletir essa ação (desativar), não a de abrir.
        icon: isSearchOpen ? TbSearchOff : TbSearch,
        description: isSearchOpen
          ? "Fechar a busca"
          : "Buscar seções, perguntas e outros itens",
        disabled: sections.length === 0,
      },
      {
        id: "addQuestion",
        label: "Adicionar pergunta",
        icon: TbPlus,
        description: "Adicionar nova pergunta ao formulário",
        disabled: sections.length === 0,
      },
      {
        id: "importQuestions",
        label: "Importar perguntas",
        icon: TbFileImport,
        description: "Importar perguntas de outro formulário",
      },
      {
        id: "addTitleDescription",
        label: "Adicionar título e descrição",
        icon: MdTitle,
        description: "Adicionar título e descrição à seção",
        disabled: sections.length === 0,
      },
      {
        id: "addImage",
        label: "Adicionar imagem",
        icon: TbPhoto,
        description: "Adicionar uma imagem ao formulário",
        disabled: sections.length === 0,
      },
      {
        id: "addVideo",
        label: "Adicionar vídeo",
        icon: TbVideo,
        description: videoLimitReached
          ? `Limite de ${MAX_VIDEOS_PER_FORM} vídeos por formulário`
          : "Adicionar um vídeo (até 3 minutos) ao formulário",
        disabled: sections.length === 0 || videoLimitReached,
      },
      {
        id: "addSection",
        label: "Adicionar seção",
        icon: TbLayoutList,
        description: "Adicionar nova seção ao formulário",
        disabled: false,
      },
    ];

    if (!isLocked) return baseActions;
    return baseActions.map((action) =>
      action.id === "search"
        ? action
        : {
            ...action,
            disabled: true,
            description: "Estrutura congelada — despublique o formulário para editar.",
          },
    );
  }, [sections.length, isSearchOpen, isLocked, videoLimitReached]);

  const handleAction = useCallback(
    (actionId: FormToolbarActionType) => {
      console.log(`[FormToolbar] Action triggered: ${actionId}`);
      switch (actionId) {
        case "search":
          // Abre/fecha a barra de busca
          toggleSearch();
          break;
        case "addQuestion":
          // Adiciona questão baseado no contexto (seleção ou primeira seção)
          addNewQuestion("short_text");
          break;
        case "importQuestions":
          // Abre painel para seleconar formulários para importação
          openFormSelectionPanel();
          break;
        case "addTitleDescription":
          // Adiciona título/descrição baseado no contexto
          addNewTitleDescription();
          break;
        case "addImage":
          // Adiciona imagem baseada no contexto
          addNewImage();
          break;
        case "addVideo":
          // Adiciona vídeo baseado no contexto
          addNewVideo();
          break;
        case "addSection":
          // Adiciona seção baseada no contexto
          addNewSection();
          break;
        default:
          console.warn(`Ação não reconhecida: ${actionId}`);
      }
    },
    [
      addNewQuestion,
      addNewTitleDescription,
      addNewImage,
      addNewVideo,
      addNewSection,
      openFormSelectionPanel,
      toggleSearch,
    ],
  );

  // Verificar se uma ação está desabilitada
  const isActionDisabled = useCallback(
    (actionId: FormToolbarActionType) => {
      const action = actions.find((a) => a.id === actionId);
      return action?.disabled ?? false;
    },
    [actions],
  );

  const value = useMemo(
    () => ({
      actions,
      handleAction,
      isActionDisabled,
    }),
    [actions, handleAction, isActionDisabled],
  );

  return (
    <FormToolbarActionsContext.Provider value={value}>
      {children}
    </FormToolbarActionsContext.Provider>
  );
};

export default FormToolbarActionsProvider;
