import { useEffect, useRef, useState } from "react";

interface UseUserOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function useUserOptionsModal({ isOpen, onClose }: UseUserOptionsModalProps) {
  const [show, setShow] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  /** Click fora para fechar
   *  */ 
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  /** Controle da animação show/hide
   *  */ 
  useEffect(() => {
    if (isOpen) {
      setShow(true);
    } else {
      const timeout = setTimeout(() => {
        setShow(false);
        onClose();
      }, 300);

      return () => clearTimeout(timeout);
    }
  }, [isOpen, onClose]);

  return { show, modalRef };
}
