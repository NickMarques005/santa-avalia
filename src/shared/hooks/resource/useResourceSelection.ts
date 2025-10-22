interface ResourceSelectionArgs {
    slug?: string;
    onNavigate: (slug: string) => void;
}

export const useResourceSelection = () => {

  const handleSelectResourceBySlug = ({slug, onNavigate}: ResourceSelectionArgs) => {

    if (!slug) {
      console.warn("Recurso sem slug — não é possível navegar");
      return;
    }
    onNavigate(slug);
  };

  return {
    handleSelectResourceBySlug
  };
};
