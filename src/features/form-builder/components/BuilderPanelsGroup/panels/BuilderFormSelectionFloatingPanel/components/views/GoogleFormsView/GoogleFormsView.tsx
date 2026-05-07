import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./GoogleFormsView.module.scss";
import GoogleFormsPlaceholderContent from "./components/GoogleFormsPlaceholderContent";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import FormSimpleItemCard from "@/shared/components/display/card/form/FormSimpleItemCard";
import CardSelectWrapper from "@/shared/components/controls/select/CardSelectWrapper";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";
import { LuChevronDown, LuLoaderCircle, LuLogOut } from "react-icons/lu";

const GoogleFormsView: React.FC = () => {
  const { state, actions } = useBuilderFormSelection();
  const { googleAuth, isAuthenticating, loadingGoogleForms, selection } = state;

  const handleConnect = async () => {
    await actions.authenticateWithGoogle();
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

  if (loadingGoogleForms && googleAuth.googleForms.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingState}>
          <div className={styles.loadingSpinner}>
            <LuLoaderCircle
              size={32}
              className={styles.spinIcon}
              color="currentColor"
            />
          </div>
          <p className={styles.loadingText}>
            Carregando seus formulários do Google...
          </p>
        </div>
      </div>
    );
  }

  if (googleAuth.googleForms.length === 0 && !loadingGoogleForms) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <EmptyStateFallback
            title="Nenhum formulário encontrado"
            description="Não encontramos formulários do Google Forms na sua conta. Crie um formulário no Google Forms e tente novamente."
            illustrationSrc={images.state_images.illustrations.large_not_found}
            illustrationAlt="Sem formulários"
            size="small"
          />
          <Button
            scheme="neutral"
            onClick={() => actions.fetchMoreGoogleForms()}
            className={styles.retryButton}
          >
            Tentar Novamente
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.authContainer}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h3 className={styles.sectionTitle}>Seus Formulários do Google</h3>
            <p className={styles.sectionDescription}>
              {googleAuth.googleForms.length} formulário
              {googleAuth.googleForms.length !== 1 ? "s" : ""} disponível
              {googleAuth.googleForms.length !== 1 ? "eis" : ""}
            </p>
          </div>

          <Button
            scheme="neutral"
            variant="ghost"
            leftIcon={LuLogOut}
            onClick={actions.disconnectGoogle}
            style={{
              background: "#7248B6",
              color: "#fff",
              padding: "12px 24px",
              fontSize: "15px",
              fontWeight: 500,
            }}
            className={styles.disconnectButton}
          >
            Desconectar
          </Button>
        </div>

        <div className={styles.gridWrapper}>
          <div className={styles.formsGrid}>
            {googleAuth.googleForms.map((form) => (
              <CardSelectWrapper
                key={form.id}
                id={form.id}
                isSelected={selection.isSelected(form.id)}
                onToggle={selection.toggleForm}
                accentColor="purple"
                checkboxPosition="top-right"
                ariaLabel={`Selecionar ${form.title}`}
              >
                <FormSimpleItemCard
                  id={form.id}
                  title={form.title}
                  formSnapshotUrl={form.formSnapshotUrl}
                  questionsCount={form.questionsCount}
                  formIcon={
                    <img
                      alt={"Google Form Icon"}
                      style={{
                        width: "16px",
                        height: "16px",
                      }}
                      src={
                        images.form_images.illustrations
                          .google_form_content_icon
                      }
                    />
                  }
                />
              </CardSelectWrapper>
            ))}
          </div>

          {googleAuth.hasMore && (
            <div className={styles.loadMoreSection}>
              <Button
                scheme="neutral"
                variant="ghost"
                leftIcon={LuChevronDown}
                onClick={actions.fetchMoreGoogleForms}
                disabled={loadingGoogleForms}
                loading={loadingGoogleForms}
                loadingText={"Carregando..."}
                style={{
                  background: "#7248B6",
                  color: "#fff",
                  padding: "12px 24px",
                  fontSize: "15px",
                  fontWeight: 500,
                }}
                className={styles.loadMoreButton}
              >
                {"Carregar Mais Formulários"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default GoogleFormsView;
