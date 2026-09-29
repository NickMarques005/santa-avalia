import React from "react";
import { useParams } from "react-router-dom";
import { useGetFormByViewToken } from "@/features/form/services/useGetFormByViewToken.api";
import FormViewRenderer from "@/features/form-builder/components/FormViewRenderer";
import FormViewHeader from "./components/FormViewHeader";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import styles from "./FormViewByTokenPage.module.scss";

const FormViewByTokenPage: React.FC = () => {
  const { viewToken } = useParams<{ viewToken: string }>();
  const { data: form, isLoading, isError } = useGetFormByViewToken(viewToken ?? null);

  if (isLoading) {
    return (
      <div className={styles.stateWrapper}>
        <FormBuilderLoaderBox
          size={120}
          loaderSize={50}
          message="Carregando formulário"
          showMessage
        />
      </div>
    );
  }

  if (isError || !form) {
    return (
      <div className={styles.stateWrapper}>
        <EmptyStateFallback
          title="Link indisponível"
          description="Esse link de visualização não existe, foi desativado, ou o link foi trocado por um novo."
          illustrationSrc={images.state_images.illustrations.large_not_found}
          illustrationAlt="Imagem de ilustração de formulário não encontrado"
          size="medium"
        />
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <FormViewHeader
        formId={form.id}
        formTitle={form.title}
        createdBy={form.createdBy}
      />
      <FormViewRenderer form={form} />
    </div>
  );
};

export default FormViewByTokenPage;
