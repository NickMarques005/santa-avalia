import React, { useState } from "react";
import { LuLogOut, LuSearch } from "react-icons/lu";
import { SiGoogleforms } from "react-icons/si";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import SearchButtonInputField from "@/shared/components/controls/input/SearchButtonInputField";
import ControlsRow from "@/shared/components/composition/control/ControlsRow/ControlsRow";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import GoogleFormPickedCard from "@/features/form-builder/components/BuilderPanelsGroup/panels/BuilderFormSelectionFloatingPanel/components/views/GoogleFormsView/components/GoogleFormPickedCard";
import { GoogleFormsCreateTabProps } from "./types";
import styles from "./GoogleFormsCreateTab.module.scss";

// Variante de seleção única (1 form só) de GoogleFormsView (form-builder,
// import de questões) — usada em "Criar Novo Formulário": escolher um
// Google Form aqui não importa questões, cria um formulário inteiro novo.
const GoogleFormsCreateTab: React.FC<GoogleFormsCreateTabProps> = ({
  isAuthenticated,
  isAuthenticating,
  isPickerBusy,
  pickedForm,
  onConnect,
  onPasteLink,
  onRemovePicked,
  onDisconnect,
}) => {
  const [linkValue, setLinkValue] = useState("");
  const { isMobileLargeDown } = useResponsive();

  if (!isAuthenticated) {
    return (
      <div className={styles.placeholderWrapper}>
        <div className={styles.placeholder}>
          <SiGoogleforms size={42} color="#7248B6" />
          <h3 className={styles.placeholderTitle}>Conectar ao Google Forms</h3>
          <p className={styles.placeholderDescription}>
            Escolha um formulário do Google Forms pra criar um formulário novo
            aqui, já com as perguntas dele. Você precisará autorizar o acesso
            temporário e somente de leitura.
          </p>
          <Button
            scheme="google"
            leftIcon={SiGoogleforms}
            onClick={onConnect}
            disabled={isAuthenticating}
            loading={isAuthenticating}
          >
            Conectar ao Google Forms
          </Button>
        </div>
      </div>
    );
  }

  const handlePasteLink = async () => {
    if (!linkValue.trim()) return;
    await onPasteLink(linkValue);
    setLinkValue("");
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.sectionTitle}>Google Forms</h3>
          <p className={styles.sectionDescription}>
            {pickedForm
              ? "1 formulário selecionado"
              : "Nenhum formulário selecionado"}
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
            onClick={onDisconnect}
          />
        ) : (
          <Button
            scheme="google"
            variant="glass"
            leftIcon={LuLogOut}
            onClick={onDisconnect}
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
          disabled={isPickerBusy}
        />
        <Button
          scheme="google"
          leftIcon={SiGoogleforms}
          onClick={onConnect}
          disabled={isPickerBusy}
          loading={isPickerBusy}
          loadingText="Abrindo..."
          width="fit-content"
        >
          {pickedForm ? "Trocar formulário" : "Selecionar do Google Forms"}
        </Button>
      </ControlsRow>

      {pickedForm && (
        <div className={styles.cardWrapper}>
          <GoogleFormPickedCard
            id={pickedForm.id}
            name={pickedForm.name}
            thumbnailUrl={pickedForm.thumbnailUrl}
            onRemove={onRemovePicked}
          />
        </div>
      )}
    </div>
  );
};

export default GoogleFormsCreateTab;
