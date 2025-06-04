import { useEffect, useState } from "react";
import { useUser } from "@/providers/user/UserProvider";

export const useMainPageHeader = () => {
  const { user, userLoading } = useUser();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!userLoading) {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    }
  }, [userLoading]);

  return { user, userLoading, isVisible };
}
