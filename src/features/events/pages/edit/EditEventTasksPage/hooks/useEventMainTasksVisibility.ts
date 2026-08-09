import { useCallback, useState } from "react";

export function useEventMainTasksVisibility() {
  const [tasksVisible, setTasksVisible] = useState(false);

  const toggle = useCallback(() => {
    setTasksVisible((prev) => !prev);
  }, []);

  return { tasksVisible, toggle };
}