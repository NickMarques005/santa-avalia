import { FC, useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import BuilderFormTemplateGrid from "./components/BuilderFormTemplateGrid";
import styles from "./BuildFormTemplatesPage.module.scss";
import BuildFormTemplatesHeader from "./components/BuildFormTemplatesHeader";
import ApplyFormSourcePanel, { ApplyFormSource } from "./components/ApplyFormSourcePanel";
import { useFormBuilderTheme } from "../../contexts/FormBuilderThemeContext";
import { useInfiniteRequestQuery } from "@/resources/api/useInfiniteRequestQuery";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { useGetFormTemplateById } from "@/features/templates/services/form/useGetFormTemplateById.api";
import { useIncrementFormTemplateUsage } from "@/features/templates/services/form/useIncrementFormTemplateUsage.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import { FormTemplate } from "@/features/templates/types/template-form.types";
import { useGoogleFormSource } from "./hooks/useGoogleFormSource";

const PAGE_SIZE = 24;

const BuildFormTemplatesPage: FC = () => {
  const { theme } = useFormBuilderTheme();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 300);

  const templatesQuery = useInfiniteRequestQuery<FormTemplate>({
    queryKey: ["template-forms", "builder", debouncedSearch],
    fetchPage: (page) =>
      fetchPagination<FormTemplate>({
        endpoint: TEMPLATE_FORM_ENDPOINTS.LIST,
        query: { page, limit: PAGE_SIZE, sort: "mostUsed", search: debouncedSearch || undefined },
      }),
  });
  const items = useMemo(
    () => (templatesQuery.data?.pages ?? []).flatMap((page) => page.data).map(mapFormTemplateToEditFormTemplateItem),
    [templatesQuery.data],
  );

  // A listagem não traz as seções: o template completo só é buscado quando o usuário escolhe um.
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>();
  const templateQuery = useGetFormTemplateById(selectedTemplateId);
  const incrementUsage = useIncrementFormTemplateUsage();
  const { success, error } = useRequestToast();

  useEffect(() => {
    if (!templateQuery.isError) return;
    error("Não foi possível carregar o template.");
    setSelectedTemplateId(undefined);
  }, [templateQuery.isError, error]);

  const google = useGoogleFormSource();
  const navigate = useNavigate();

  const templateSource = useMemo<ApplyFormSource | null>(() => {
    const template = templateQuery.data;
    if (!selectedTemplateId || template?.id !== selectedTemplateId) return null;
    return {
      kind: "template",
      title: template.title,
      sections: template.sections ?? [],
      header: {
        ...template.header,
        title: template.title,
        description: template.description,
      },
      themeColor: template.theme?.color,
      settings: template.settings,
    };
  }, [selectedTemplateId, templateQuery.data]);

  const source = templateSource ?? google.source;

  const handleApplied = () => {
    if (!source) return;
    if (source.kind === "template" && selectedTemplateId) incrementUsage.mutate({ id: selectedTemplateId });
    success(
      `"${source.title}" foi aplicado a este formulário`,
      source.kind === "template" ? "Template aplicado" : "Formulário do Google aplicado",
    );
    // Volta pra aba Formulário (rota index do builder) pra mostrar o resultado.
    navigate("..", { relative: "path" });
  };

  const handleClosePanel = () => {
    setSelectedTemplateId(undefined);
    google.clearSource();
  };

  const handleLoadMore = () => {
    if (templatesQuery.hasNextPage && !templatesQuery.isFetchingNextPage) templatesQuery.fetchNextPage();
  };

  return (
    <div className={clsx(styles.container, theme.color && `theme-${theme.color}`)}>
      <div className={clsx(styles.contentWrapper, "theme-canvas-bg")}>
        <BuildFormTemplatesHeader
          search={search}
          onSearchChange={setSearch}
          onPickGoogleForm={google.pickGoogleForm}
          isGoogleBusy={google.isBusy}
        />

        <div className={styles.content}>
          <BuilderFormTemplateGrid
            formTemplates={items}
            initialLoading={templatesQuery.isLoading}
            onUseTemplate={(item) => setSelectedTemplateId(item.id)}
            hasMore={!!templatesQuery.hasNextPage}
            isLoadingMore={templatesQuery.isFetchingNextPage}
            onLoadMore={handleLoadMore}
            emptyComponent={
              debouncedSearch ? (
                <EmptyStateFallback
                  title="Nenhum template encontrado"
                  description="Tente buscar por outro nome."
                  illustrationSrc={images.state_images.illustrations.large_not_found}
                  illustrationAlt="Sem resultados"
                  size="small"
                />
              ) : undefined
            }
          />
        </div>
      </div>

      <ApplyFormSourcePanel
        source={source}
        onClose={handleClosePanel}
        onApplied={handleApplied}
      />
    </div>
  );
};

export default BuildFormTemplatesPage;
