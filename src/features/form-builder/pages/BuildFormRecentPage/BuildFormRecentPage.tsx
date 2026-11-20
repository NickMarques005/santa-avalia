import { FC, useState } from "react";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { LuArrowUpRight, LuClipboardX, LuSearchX } from "react-icons/lu";
import styles from "./BuildFormRecentPage.module.scss";
import { useFormBuilderTheme } from "../../contexts/FormBuilderThemeContext";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { useMyFormsService } from "@/features/form/hooks/useMyFormsService";
import useFormsPresence from "@/features/form-builder/services/useFormsPresence.api";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import Button from "@/shared/components/controls/toggle/button/Button";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import FormOverviewGridCard from "@/features/form/components/_cards/FormOverviewGridCard";
import SkeletonFormOverviewGridCard from "@/shared/components/feedback/skeleton/card/form/SkeletonFormOverviewGridCard";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";

const PAGE_SIZE = 24;
// Altura fixa da linha (a virtualização precisa dela): capa 140px + título em 2 linhas + descrição + rodapé.
const CARD_ROW_HEIGHT = 344;

const BuildFormRecentPage: FC = () => {
  const { theme } = useFormBuilderTheme();
  const navigate = useNavigate();
  const currentFormId = useFormBuilderStore((s) => s.formData?.id ?? null);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 300);

  const { forms, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useMyFormsService({
    scope: "worked",
    sort: "recent",
    search: debouncedSearch || undefined,
    excludeFormId: currentFormId,
    limit: PAGE_SIZE,
    enabled: !!currentFormId,
  });
  const presence = useFormsPresence(forms.map((form) => form.id));

  const openForm = (form: FormOverviewItem) => navigate(CompleteBuildFormPaths.ROOT.replace(":id", form.id));

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  };

  return (
    <div className={clsx(styles.container, theme.color && `theme-${theme.color}`)}>
      <div className={clsx(styles.contentWrapper, "theme-canvas-bg")}>
        <SectionHeader
          className={styles.header}
          title="Recentes"
          description="Os formulários em que você trabalhou por último. Abra outro sem sair do builder."
          rightContent={
            <div className={styles.actions}>
              <SearchDynamicInputField
                value={search}
                onChange={setSearch}
                placeholder="Buscar formulários..."
                variant="filled"
                inputSize="md"
              />
              <Button
                scheme="neutral"
                variant="ghost"
                rightIcon={LuArrowUpRight}
                onClick={() => navigate(CompleteDesktopPaths.LIBRARY_FORMS)}
              >
                Ver todos
              </Button>
            </div>
          }
        />

        <VirtualizedGrid<FormOverviewItem>
          items={forms}
          renderCard={(form) => (
            <FormOverviewGridCard item={form} presence={presence[form.id]} onOpen={openForm} />
          )}
          minCardWidth={280}
          maxColumns={4}
          gap={16}
          rowHeight={CARD_ROW_HEIGHT}
          overscan={2}
          enableWindowScroll
          initialLoading={isLoading && forms.length === 0}
          skeletonItem={<SkeletonFormOverviewGridCard />}
          initialSkeletonCount={2}
          hasMore={hasNextPage}
          isLoadingMore={isFetchingNextPage}
          loadMore={handleLoadMore}
          paginatedLoadingMode="skeleton"
          paginatedSkeletonRows={1}
          isEmpty={forms.length === 0}
          emptyComponent={
            <EmptyStateFallback
              icon={debouncedSearch ? <LuSearchX /> : <LuClipboardX />}
              title="Nenhum formulário encontrado."
              description={
                debouncedSearch
                  ? "Tente buscar por outro nome."
                  : "Os formulários que você criar ou editar aparecem aqui."
              }
              size="small"
              variant="minimal"
            />
          }
          containerStyle={{ width: "100%" }}
        />
      </div>
    </div>
  );
};

export default BuildFormRecentPage;
