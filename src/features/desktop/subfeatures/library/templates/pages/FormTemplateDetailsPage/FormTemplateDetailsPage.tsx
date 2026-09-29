import React from "react";
import { useParams } from "react-router-dom";
import FormViewRenderer from "@/features/form-builder/components/FormViewRenderer";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { useGetFormTemplateById } from "@/features/templates/services/form";
import { useDesktopContentOwnScroll } from "@/features/desktop/contexts/DesktopContentScrollContext";
import FormTemplateViewHeader from "./components/FormTemplateViewHeader";
import styles from "./FormTemplateDetailsPage.module.scss";

// Visualização somente-leitura de 1 FormTemplate — rota autenticada dentro
// do app. Mesma estrutura de FormViewByTokenPage (wrapper height:100% +
// header sticky + FormViewRenderer com scroll próprio), pra ficar
// consistente com como o app trata "modo leitura" de forms em geral.
const FormTemplateDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: template, isLoading, isError } = useGetFormTemplateById(id);

  // Este wrapper é quem rola (FormViewRenderer.content), não o
  // .desktopContent do DesktopLayout — ver useDesktopContentOwnScroll.
  useDesktopContentOwnScroll();

  if (isLoading) {
    return (
      <div className={styles.stateWrapper}>
        <FormBuilderLoaderBox
          size={120}
          loaderSize={50}
          message="Carregando template"
          showMessage
        />
      </div>
    );
  }

  if (isError || !template) {
    return (
      <div className={styles.stateWrapper}>
        <EmptyStateFallback
          title="Template indisponível"
          description="Esse template não existe, foi removido, ou você não tem permissão para visualizá-lo."
          illustrationSrc={images.state_images.illustrations.large_not_found}
          illustrationAlt="Imagem de ilustração de template não encontrado"
          size="medium"
        />
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <FormTemplateViewHeader template={template} />
      <FormViewRenderer form={template} />
    </div>
  );
};

export default FormTemplateDetailsPage;
