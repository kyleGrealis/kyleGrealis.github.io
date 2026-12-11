import { useCallback } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";

export function useViewNavigate() {
  const navigate = useNavigate();

  return useCallback(
    (to: string) => {
      const focusMain = () => {
        window.scrollTo({ top: 0, behavior: "instant" });
        const main = document.getElementById("main-content");
        main?.focus({ preventScroll: true });
      };

      if (typeof document.startViewTransition !== "function") {
        navigate(to);
        requestAnimationFrame(focusMain);
        return;
      }

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          navigate(to);
        });
        window.scrollTo({ top: 0, behavior: "instant" });
      });

      transition.finished.finally(() => {
        const main = document.getElementById("main-content");
        main?.focus({ preventScroll: true });
      });
    },
    [navigate]
  );
}
