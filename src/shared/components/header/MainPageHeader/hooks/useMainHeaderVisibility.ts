import { useEffect, useState } from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";

export const useHeaderVisibility = () => {
  const { userLoading } = useUser();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [userLoading]);

  return isVisible;
};
