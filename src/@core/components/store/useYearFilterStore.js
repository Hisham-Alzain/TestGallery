import {create} from "zustand";

export const useFilterStore = create((set) => ({
  selectedFilterId: 0,
  setSelectedFilterId: (id) => set((state) => ({ selectedFilterId: id })),
}));
