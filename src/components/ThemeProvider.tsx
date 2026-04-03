"use client";

import { useEffect } from "react";
import { useEnvStore } from "@/store/env-store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const darkMode = useEnvStore((s) => s.darkMode);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return <>{children}</>;
}
