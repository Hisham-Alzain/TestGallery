import create from "zustand";

export const useMediaDataStore = create((set) => ({
  mediaData: null,
  setMediaData: (data) => set({ mediaData: data }),
}));
