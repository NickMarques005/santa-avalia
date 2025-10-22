import React, { useCallback, useMemo, useState } from "react";
import { v4 as uuid } from "uuid";
import { ModalManagerContext } from "./ModalManagerContext";
import {
  ModalOptions,
  ModalManagerContextType,
  ModalOpenParams
} from "./types";
import { ModalInstance, ModalType } from "@/shared/types/components/modal.types";

export const ModalManagerProvider = ({ children }: { children: React.ReactNode }) => {
  const [stack, setStack] = useState<ModalInstance[]>([]);

  const openModal = useCallback(
    ({
      type,
      props = {},
      options = {},
    }: ModalOpenParams): string => {
      const id = options.id || uuid();
      const newModal: ModalInstance = {
        id,
        type,
        props,
        isBlocking: options.isBlocking ?? true,
        onClose: options.onClose,
        priority: options.priority ?? 0,
      };
      setStack((prev) => (options.replace ? [newModal] : [...prev, newModal]));
      return id;
    },
    []
  );

  const closeModal = useCallback((id?: string) => {
    setStack((prev) => {
      if (!id) return prev.slice(0, -1);
      return prev.filter((m) => m.id !== id);
    });
  }, []);

  const replaceModal = useCallback(
    (args: { type: ModalType; props?: any; options?: ModalOptions }): string => {
      return openModal({ ...args, options: { ...args.options, replace: true } });
    },
    [openModal]
  );

  const updateModal = useCallback((id: string, newProps: Partial<any>) => {
    setStack((prev) =>
      prev.map((m) => (m.id === id ? { ...m, props: { ...m.props, ...newProps } } : m))
    );
  }, []);

  const clearModals = useCallback(() => setStack([]), []);
  const topModal = useMemo(() => (stack.length > 0 ? stack[stack.length - 1] : null), [stack]);

  const value: ModalManagerContextType = {
    openModal,
    closeModal,
    replaceModal,
    updateModal,
    clearModals,
    modals: stack,
    topModal,
  };

  return (
    <ModalManagerContext.Provider value={value}>
      {children}
    </ModalManagerContext.Provider>
  );
};
