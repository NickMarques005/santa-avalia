import React, { useEffect, useMemo, useState } from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import SearchButtonInputField from "@/shared/components/controls/input/SearchButtonInputField";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import GoogleFormPickedCard from "./components/GoogleFormPickedCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import styles from "./GoogleFormsView.module.scss";
import GoogleFormsPlaceholderContent from "./components/GoogleFormsPlaceholderContent";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { LuLogOut, LuSearch } from "react-icons/lu";
import { SiGoogleforms } from "react-icons/si";
import ControlsRow from "@/shared/components/composition/control/ControlsRow/ControlsRow";

// Seleção inteira já vive em memória (vem do Picker) — paginação é só
// cosmética/client-side, sem busca ao backend.
const PICKED_GOOGLE_FORMS_PAGE_SIZE = 8;

const GoogleFormsView: React.FC = () => {
  const { state, actions } = useBuilderFormSelection();
  const {
    googleAuth,
    isAuthenticating,
    isGooglePickerBusy,
    pickedGoogleForms,
  } = state;
  const [linkValue, setLinkValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { isMobileLargeDown } = useResponsive();

  const totalPages = Math.max(
    1,
    Math.ceil(pickedGoogleForms.length / PICKED_GOOGLE_FORMS_PAGE_SIZE)
  );

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const paginatedGoogleForms = useMemo(
    () =>
      pickedGoogleForms.slice(
        (currentPage - 1) * PICKED_GOOGLE_FORMS_PAGE_SIZE,
        currentPage * PICKED_GOOGLE_FORMS_PAGE_SIZE
      ),
    [pickedGoogleForms, currentPage]
  );

  const handleConnect = async () => {
    await actions.openGooglePicker();
  };

  if (!googleAuth.isAuthenticated) {
    return (
      <div className={styles.container}>
        <GoogleFormsPlaceholderContent
          onConnect={handleConnect}
          isAuthenticating={isAuthenticating}
        />
      </div>
    );
  }

  const handlePasteLink = async () => {
    if (!linkValue.trim()) return;
    await actions.pasteGoogleFormLink(linkValue);
    setLinkValue("");
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h3 className={styles.sectionTitle}>Google Forms</h3>
            <p className={styles.sectionDescription}>
              {pickedGoogleForms.length} formulário
              {pickedGoogleForms.length !== 1 ? "s" : ""} selecionado
              {pickedGoogleForms.length !== 1 ? "s" : ""}
            </p>
          </div>

          {isMobileLargeDown ? (
            <IconToggleButton
              icon={LuLogOut}
              iconSize={16}
              ariaLabel="Desconectar do Google"
              title="Desconectar"
              scheme="google"
              variant="glass"
              className={styles.disconnectButton}
              onClick={actions.disconnectGoogle}
            />
          ) : (
            <Button
              scheme={"google"}
              variant="glass"
              leftIcon={LuLogOut}
              onClick={actions.disconnectGoogle}
              className={styles.disconnectButton}
            >
              Desconectar
            </Button>
          )}
        </div>

        <ControlsRow wrap>
          <SearchButtonInputField
            value={linkValue}
            onChange={setLinkValue}
            onSearch={handlePasteLink}
            buttonLabel="Abrir"
            buttonIcon={LuSearch}
            placeholder="Colar link ou ID do formulário"
            disabled={isGooglePickerBusy}
            className={styles.linkInputWrapper}
            buttonClassName={styles.linkSearchButton}
          />
          <Button
            scheme="google"
            leftIcon={SiGoogleforms}
            onClick={() => actions.openGooglePicker()}
            disabled={isGooglePickerBusy}
            loading={isGooglePickerBusy}
            loadingText="Abrindo..."
            width={"fit-content"}
          >
            Selecionar do Google Forms
          </Button>
        </ControlsRow>

        <div className={styles.gridWrapper}>
          <BaseGrid
            items={paginatedGoogleForms}
            renderCard={(form) => (
              <GoogleFormPickedCard
                key={form.id}
                id={form.id}
                name={form.name}
                thumbnailUrl={form.thumbnailUrl}
                onRemove={() => actions.removePickedGoogleForm(form.id)}
              />
            )}
            isEmpty={pickedGoogleForms.length === 0}
            emptyComponent={
              <EmptyStateFallback
                title="Nenhum formulário selecionado ainda"
                description='Clique em "Selecionar do Google Forms" ou cole um link/ID acima.'
                icon={<SiGoogleforms size={42} color={"#b4b4b4"} />}
                size="medium"
              />
            }
            minCardWidth={150}
            maxCardWidth={200}
            maxColumns={4}
            gap={12}
            usePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            paginationSize="sm"
          />
        </div>
      </div>
    </div>
  );
};
export default GoogleFormsView;
