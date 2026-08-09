// src/shared/hooks/form/useFocusFieldAcrossNavigation.ts
import { useCallback } from "react";
import { FieldPath, FieldValues, UseFormReturn } from "react-hook-form";

interface UseFocusFieldAcrossNavigationArgs<
  TFieldValues extends FieldValues,
  TView extends string,
> {
  methods: UseFormReturn<TFieldValues>;
  resolveView: (fieldPath: string) => TView;
  currentView: TView;
  navigateToView: (view: TView) => void;
  // Duração aproximada, em ms, da transição
  transitionDurationMs?: number;
}

// Hook genérico para focar um campo de formulário que pode estar fora da
// view/tab ativa no momento (navegação interna por abas, wizard, accordion).
export function useFocusFieldAcrossNavigation<
  TFieldValues extends FieldValues,
  TView extends string,
>({
  methods,
  resolveView,
  currentView,
  navigateToView,
  transitionDurationMs = 320,
}: UseFocusFieldAcrossNavigationArgs<TFieldValues, TView>) {
  const focusField = useCallback(
    (fieldPath: FieldPath<TFieldValues>) => {
      const targetView = resolveView(fieldPath as string);

      const runFocus = () => {
        methods.setFocus(fieldPath);
      };

      if (targetView === currentView) {
        // Já está na view certa. requestAnimationFrame garante que
        // qualquer atualização de DOM pendente no mesmo tick já foi commitada.
        requestAnimationFrame(runFocus);
        return;
      }

      navigateToView(targetView);
      // Aguarda o tempo estimado da transição antes de tentar focar. Não é uma
      // garantia absoluta — se a transição demorar mais que o estimado em
      // dispositivos lentos, o foco pode falhar silenciosamente.
      window.setTimeout(runFocus, transitionDurationMs);
    },
    [methods, resolveView, currentView, navigateToView, transitionDurationMs],
  );

  return { focusField };
}