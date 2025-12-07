import {create} from "zustand";

interface FilterStoreState {
  selectedFilterId: number;
  setSelectedFilterId: (id: number) => void;
}

export const useFilterStore = create<FilterStoreState>((set) => ({
  selectedFilterId: 0,
  setSelectedFilterId: (id) => set((state) => ({ selectedFilterId: id })),
}));
