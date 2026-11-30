import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import React, { useEffect, useState } from "react";
import { FaPersonChalkboard } from "react-icons/fa6";
import { LuPlus } from "react-icons/lu";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import DesktopTopicHeader from "@/features/desktop/components/DesktopTopicHeader";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonPresentationCard from "@/shared/components/feedback/skeleton/card/presentation/SkeletonPresentationCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { useUser } from "@/app/contexts/global/user/UserContext";
import images from "@/shared/utils/ui/images/images";
import { useListMyPresentations } from "@/features/presentations/services/presentation.api";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import type { PresentationStatus } from "@/features/presentations/types/presentation.types";
import PresentationCard from "./components/PresentationCard";
import CreatePresentationFloatingPanel from "@/features/presentations/components/CreatePresentationFloatingPanel";
import styles from "./MyPresentationsPage.module.scss";
import HelpButton from "@/features/documentation/components/HelpButton";

type StatusFilter = PresentationStatus | "all";

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "Todos os status" },
  { value: "draft", label: "Rascunho / agendada" },
  { value: "in_progress", label: "Em andamento" },
  { value: "finished", label: "Encerrada" },
];

const PAGE_SIZE = GRID_PAGE_SIZE;

// Lista só as minhas apresentações (criador ou participante) — não existe rota global de apresentações.
const MyPresentationsPage: React.FC = () => {
  const { user } = useUser();
  const canCreate = user?.role === "gerente" || user?.role === "administrador";
  const { navigateTo } = useNavigationHelper();
  const createPanel = useSimpleToggle(false);
  const searchControls = useSearchInput({ debounceMs: 300 });
  const [status, setStatus] = useState<StatusFilter>("all");
  const [page, setPage] = useState(1);
  const search = searchControls.debouncedSearch.trim();

  useEffect(() => setPage(1), [search, status]);

  const { data, isLoading, isError, refetch, isFetching } = useListMyPresentations({
    search: search || undefined,
    status: status === "all" ? undefined : status,
    page,
    limit: PAGE_SIZE,
  });

  const presentations = data?.data ?? [];
  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;
  const isFiltering = !!search || status !== "all";

  const emptyState = isError ? (
    <EmptyStateFallback
      icon={<FaPersonChalkboard />}
      title="Não foi possível carregar as apresentações."
      description="Verifique sua conexão e tente de novo."
      size="small"
      variant="minimal"
      cta={
        <Button scheme="primary" variant="outline" loading={isFetching} onClick={() => refetch()}>
          Tentar novamente
        </Button>
      }
    />
  ) : (
    <EmptyStateFallback
      icon={<FaPersonChalkboard />}
      title={isFiltering ? "Nenhuma apresentação encontrada." : "Você ainda não tem apresentações."}
      description={
        isFiltering
          ? "Ajuste a busca ou o filtro de status."
          : canCreate
            ? "Crie uma apresentação para organizar projetos, formulários e avaliadores."
            : "Quando alguém adicionar você a uma apresentação, ela aparece aqui."
      }
      size="small"
      variant="minimal"
      cta={
        !isFiltering && canCreate ? (
          <Button leftIcon={LuPlus} scheme="primary" radius="pill" onClick={createPanel.open}>
            Nova apresentação
          </Button>
        ) : undefined
      }
    />
  );

  return (
    <ScreenFrame
      header={
        <DesktopTopicHeader
          title="Minhas Apresentações"
          description="Bancas e apresentações avulsas: monte os projetos, vincule formulários e avalie no dia."
          imageSrc={images.desktop_images.my_presentations_banner}
        />
      }
    >
      <div className={styles.view}>
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}>
            <SearchDynamicInputField
              value={searchControls.search}
              onChange={searchControls.onSearchChange}
              placeholder="Buscar apresentações..."
              inputSize="md"
              variant="filled"
              className={styles.searchField}
            />
            <SelectDropdown
              options={STATUS_OPTIONS}
              selected={status}
              onChange={withDefinedOnly(setStatus)}
              placeholder="Status"
              size="md"
              variant="none"
            />
          </div>
          <div className={styles.toolbarRight}>
            <span className={styles.total}>
              {data?.total ?? 0} apresentaç{data?.total === 1 ? "ão" : "ões"}
            </span>
            {canCreate && (
              <Button leftIcon={LuPlus} scheme="primary" radius="pill" onClick={createPanel.open}>
                Nova apresentação
              </Button>
            )}
            <HelpButton
              slug="apresentacoes/introducao"
              mobileSize="sm"
              ariaLabel="Ajuda sobre apresentações"
            />
          </div>
        </div>

        <BaseGrid
          items={presentations}
          renderCard={(presentation) => (
            <PresentationCard
              key={presentation.id}
              presentation={presentation}
              onClick={() => navigateTo(presentationPath(presentation.id))}
            />
          )}
          isEmpty={!isLoading && presentations.length === 0}
          emptyComponent={emptyState}
          initialLoading={isLoading}
          skeletonCard={<SkeletonPresentationCard />}
          minCardWidth={260}
          gap={16}
          usePagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>

      <CreatePresentationFloatingPanel isOpen={createPanel.isOpen} onClose={createPanel.close} />
    </ScreenFrame>
  );
};

export default MyPresentationsPage;
