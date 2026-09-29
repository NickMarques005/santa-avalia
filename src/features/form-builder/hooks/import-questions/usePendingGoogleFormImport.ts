import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import type { FormSection } from "@/features/form/types/form.types";

interface PendingGoogleImportLocationState {
  pendingGoogleImportSections?: FormSection[];
}

// Handoff de "criar formulário a partir do Google Forms" (painel "Criar Novo
// Formulário"): a criação só manda title/description pro backend — as
// seções já mapeadas do Google Form chegam aqui via location.state e são
// inseridas no form recém-criado (ainda vazio) assim que ele termina de
// carregar, reaproveitando a mesma action de import da Fase 1
// (`importFormQuestions`), sem precisar de nenhum endpoint novo.
export function usePendingGoogleFormImport() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoading = useFormBuilderStore((s) => s.ui.isLoading);
  const formData = useFormBuilderStore((s) => s.formData);
  const importFormQuestions = useFormBuilderStore((s) => s.importFormQuestions);
  const importedRef = useRef(false);

  useEffect(() => {
    const state = location.state as PendingGoogleImportLocationState | null;
    const sections = state?.pendingGoogleImportSections;
    if (!sections || sections.length === 0) return;
    if (importedRef.current) return;
    if (isLoading || !formData) return;

    importedRef.current = true;
    importFormQuestions(
      sections.map((section) => ({
        title: section.title ?? "",
        isNewSection: true,
        contents: section.content,
      }))
    );
    navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate, isLoading, formData, importFormQuestions]);
}

export default usePendingGoogleFormImport;
