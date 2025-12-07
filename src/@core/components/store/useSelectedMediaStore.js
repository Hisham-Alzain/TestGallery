// Create a store to manage selected media IDs
import create from "zustand";

export const useSelectedMediaStore = create((set) => ({
  selectedMediaIds: [],
  setSelectedMediaIds: (ids) => set({ selectedMediaIds: ids }),
}));

