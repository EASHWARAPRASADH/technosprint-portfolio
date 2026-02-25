import { create } from "zustand";

export type CursorType = "default" | "hover" | "text" | "drag" | "video" | "link";

interface AppState {
    isLoaded: boolean;
    setIsLoaded: (isLoaded: boolean) => void;
    cursorType: CursorType;
    setCursorType: (type: CursorType) => void;
}

export const useStore = create<AppState>((set) => ({
    isLoaded: false,
    setIsLoaded: (isLoaded) => set({ isLoaded }),
    cursorType: "default",
    setCursorType: (cursorType) => set({ cursorType }),
}));
