import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark";

interface ThemeStore {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const applyThemeToHtml = (t: Theme) => {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", t === "dark");
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: "light",

      setTheme: (t) => {
        applyThemeToHtml(t);
        set({ theme: t });
      },

      toggleTheme: () => {
        const next: Theme = get().theme === "dark" ? "light" : "dark";
        applyThemeToHtml(next);
        set({ theme: next });
      },
    }),
    {
      name: "theme",
      onRehydrateStorage: () => (state) => {
        // quando carregar do localStorage, aplica no html imediatamente
        if (state?.theme) applyThemeToHtml(state.theme);
      },
    }
  )
);
