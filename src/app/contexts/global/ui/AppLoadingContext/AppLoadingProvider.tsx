import React, { useState, useCallback, useRef, useEffect } from "react";
import { AppLoadingContext } from "./AppLoadingContext";
import { AppLoadingProviderProps, ShowLoadingOptions } from "./types";
import BaseLoaderScreen from "@/shared/components/feedback/loader/BaseLoaderScreen";
import { AppLoadingState } from "@/shared/types/components/loading.types";

export const AppLoadingProvider: React.FC<AppLoadingProviderProps> = ({
  children,
  defaultPreventInteraction = true,
  defaultTimeout = 30000,
}) => {
  const [state, setState] = useState<AppLoadingState>({
    isLoading: false,
    message: undefined,
    loadingContent: undefined,
    preventInteraction: defaultPreventInteraction,
    timeout: defaultTimeout,
    progress: undefined,
    showProgress: false,
  });

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearLoadingTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const showLoading = useCallback(
    (options: ShowLoadingOptions = {}) => {
      const {
        message,
        loadingContent,
        preventInteraction = defaultPreventInteraction,
        timeout = defaultTimeout,
        showProgress = false,
        progressConfig,
      } = options;

      clearLoadingTimeout();

      setState({
        isLoading: true,
        message,
        loadingContent,
        preventInteraction,
        timeout,
        progress: showProgress ? 0 : undefined,
        showProgress,
        progressConfig,
      });

      if (timeout && timeout > 0) {
        timeoutRef.current = setTimeout(() => {
          console.error(
            `⚠️ Loading timeout atingido (${timeout}ms). Forçando fechamento.`
          );
          hideLoading();
        }, timeout);
      }
    },
    [defaultPreventInteraction, defaultTimeout, clearLoadingTimeout]
  );

  const hideLoading = useCallback(() => {
    clearLoadingTimeout();

    setState({
      isLoading: false,
      message: undefined,
      loadingContent: undefined,
      preventInteraction: defaultPreventInteraction,
      timeout: defaultTimeout,
      progress: undefined,
      showProgress: false,
    });
  }, [clearLoadingTimeout, defaultPreventInteraction, defaultTimeout]);

  const updateMessage = useCallback((message: string) => {
    setState((prev) => ({
      ...prev,
      message,
    }));
  }, []);

  // Nova função para atualizar progresso
  const updateProgress = useCallback((progress: number, message?: string) => {
    setState((prev) => ({
      ...prev,
      progress: Math.min(Math.max(progress, 0), 100),
      ...(message && { message }),
    }));
  }, []);

  useEffect(() => {
    return () => {
      clearLoadingTimeout();
    };
  }, [clearLoadingTimeout]);

  const value = {
    isLoading: state.isLoading,
    message: state.message,
    progress: state.progress,
    showProgress: state.showProgress,
    showLoading,
    hideLoading,
    updateMessage,
    updateProgress,
  };

  return (
    <AppLoadingContext.Provider value={value}>
      {children}

      {state.isLoading && (
        <BaseLoaderScreen
          message={state.message}
          preventInteraction={state.preventInteraction}
          progress={state.progress}
          showProgress={state.showProgress}
          progressConfig={state.progressConfig}
        >
          {state.loadingContent}
        </BaseLoaderScreen>
      )}
    </AppLoadingContext.Provider>
  );
};

AppLoadingProvider.displayName = "AppLoadingProvider";