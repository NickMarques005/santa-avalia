import { useEffect, useRef, useCallback } from "react";

interface UseAutoScrollForNewMessagesParams {
  listRef: React.RefObject<HTMLDivElement | null>;
}

export function useAutoScrollForNewMessages({
  listRef,
}: UseAutoScrollForNewMessagesParams) {
  const listEndRef = useRef<HTMLElement | null>(null);
  const isUserAtBottomRef = useRef(true);

  const checkIfAtBottom = useCallback(() => {
    const container = listRef.current;
    if (!container) return;

    const threshold = 50;
    const atBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight <
      threshold;

    isUserAtBottomRef.current = atBottom;
  }, [listRef]);

  const scrollToBottom = (smooth = true) => {
    if (listEndRef.current) {
      listEndRef.current.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
      });
    }
  };

  const handleNewMessages = useCallback(() => {
    if (isUserAtBottomRef.current) {
      scrollToBottom(true);
    }
  }, []);

  useEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const handleScroll = () => checkIfAtBottom();

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [listRef, checkIfAtBottom]);

  return {
    listEndRef,
    scrollToBottom,
    handleNewMessages,
  };
}