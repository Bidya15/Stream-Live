import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("StreamLive-Theme") || "light",
  setTheme: (theme) => {
    localStorage.setItem("StreamLive-Theme", theme);
    set({ theme });
  },
}));
