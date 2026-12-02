import { useCallback, useEffect, useState } from "react";

export type ColorScheme = "dark" | "light";

function readMetaScheme(): ColorScheme {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  return meta?.content === "light" ? "light" : "dark";
}

function applyScheme(scheme: ColorScheme) {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = scheme;
  }
  try {
    localStorage.setItem("color-scheme", scheme);
  } catch {
    // Storage may be blocked; scheme still applies for the session.
  }
}

export function useTheme() {
  const [scheme, setScheme] = useState<ColorScheme>(() => readMetaScheme());

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "color-scheme") return;
      const next: ColorScheme = event.newValue === "light" ? "light" : "dark";
      const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="color-scheme"]'
      );
      if (meta) meta.content = next;
      setScheme(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = useCallback(() => {
    setScheme((current) => {
      const next: ColorScheme = current === "dark" ? "light" : "dark";
      applyScheme(next);
      return next;
    });
  }, []);

  return { scheme, toggle };
}
